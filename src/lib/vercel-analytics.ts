import 'server-only';

import * as Sentry from '@sentry/nextjs';
import { unstable_cache } from 'next/cache';

import prisma from './db';
import { checkAuth } from './server-utils-admin';

const VERCEL_API_URL = 'https://api.vercel.com/v1/query/web-analytics/visits/aggregate';
const ANALYTICS_RANGE_DAYS = 30;
const TOP_LIMIT = 5;
const DAY_MS = 24 * 60 * 60 * 1000;
const PROJECT_PATH_PREFIX = '/project/';

const DEVICE_LABELS: Record<string, string> = {
  desktop: 'Desktop',
  mobile: 'Mobile',
  tablet: 'Tablet',
};

type AggregateRow = {
  pageviews?: number;
  visitors?: number;
  timestamp?: string;
} & Record<string, string | number | null | undefined>;

type AggregateResponse = {
  data?: AggregateRow[];
};

export type AnalyticsBarItem = {
  label: string;
  value: number;
};

export type AnalyticsDailyItem = {
  date: string;
  pageviews: number;
  visitors: number;
};

export type VercelAnalyticsData = {
  rangeDays: number;
  totals: { pageviews: number; visitors: number };
  daily: AnalyticsDailyItem[];
  topPages: AnalyticsBarItem[];
  topCountries: AnalyticsBarItem[];
  topReferrers: AnalyticsBarItem[];
  topProjects: AnalyticsBarItem[];
  devices: AnalyticsBarItem[];
};

export type VercelAnalyticsResult =
  | { status: 'ok'; data: VercelAnalyticsData }
  | { status: 'not-configured' }
  | { status: 'error' };

function getConfig() {
  const token = process.env.VERCEL_ANALYTICS_TOKEN;
  const projectId = process.env.VERCEL_PROJECT_ID;
  const teamId = process.env.VERCEL_TEAM_ID;
  if (!token || !projectId) return null;
  return { token, projectId, teamId };
}

async function queryAggregate(
  config: NonNullable<ReturnType<typeof getConfig>>,
  params: { by: string; since: string; until: string; limit?: number; filter?: string }
): Promise<AggregateRow[]> {
  const searchParams = new URLSearchParams({
    projectId: config.projectId,
    by: params.by,
    since: params.since,
    until: params.until,
  });
  if (config.teamId) searchParams.set('teamId', config.teamId);
  if (params.limit) searchParams.set('limit', String(params.limit));
  if (params.filter) searchParams.set('filter', params.filter);

  return Sentry.startSpan(
    { op: 'http.client', name: `Vercel Web Analytics aggregate by ${params.by}` },
    async (span) => {
      const response = await fetch(`${VERCEL_API_URL}?${searchParams.toString()}`, {
        headers: { Authorization: `Bearer ${config.token}` },
        cache: 'no-store',
      });
      span.setAttribute('http.status_code', response.status);
      if (!response.ok) {
        throw new Error(
          `Vercel Web Analytics request failed (by=${params.by}): ${response.status} ${response.statusText}`
        );
      }
      const json = (await response.json()) as AggregateResponse;
      return json.data ?? [];
    }
  );
}

const regionNames = new Intl.DisplayNames(['en'], { type: 'region' });

function countryName(code: string) {
  try {
    return regionNames.of(code) ?? code;
  } catch {
    return code;
  }
}

function toBarItems(
  rows: AggregateRow[],
  dimension: string,
  {
    formatLabel = (value: string) => value,
    emptyLabel = 'Unknown',
    metric = 'pageviews',
  }: {
    formatLabel?: (value: string) => string;
    emptyLabel?: string;
    metric?: 'pageviews' | 'visitors';
  } = {}
): AnalyticsBarItem[] {
  return rows
    .map((row) => {
      const raw = row[dimension];
      const label = typeof raw === 'string' && raw.length > 0 ? formatLabel(raw) : emptyLabel;
      return { label, value: row[metric] ?? 0 };
    })
    .filter((item) => item.value > 0);
}

function slugFromPath(path: string) {
  return path.startsWith(PROJECT_PATH_PREFIX)
    ? path.slice(PROJECT_PATH_PREFIX.length).replace(/\/$/, '')
    : null;
}

/** Maps "/project/<slug>" paths to project titles so the chart shows readable names. */
async function getProjectTitles(rows: AggregateRow[]) {
  const slugs = rows
    .map((row) => row.requestPath)
    .map((path) => (typeof path === 'string' ? slugFromPath(path) : null))
    .filter((slug): slug is string => Boolean(slug));
  if (slugs.length === 0) return new Map<string, string>();

  const projects = await prisma.project.findMany({
    where: { slug: { in: slugs } },
    select: { slug: true, title: true },
  });
  return new Map(projects.map((project) => [project.slug, project.title]));
}

/** Fills days without traffic with zeros so the daily chart has no gaps. */
function buildDaily(rows: AggregateRow[], sinceMs: number): AnalyticsDailyItem[] {
  const byDate = new Map<string, AggregateRow>();
  rows.forEach((row) => {
    if (row.timestamp) byDate.set(row.timestamp.slice(0, 10), row);
  });

  return Array.from({ length: ANALYTICS_RANGE_DAYS }, (_, index) => {
    const date = new Date(sinceMs + index * DAY_MS).toISOString().slice(0, 10);
    const row = byDate.get(date);
    return { date, pageviews: row?.pageviews ?? 0, visitors: row?.visitors ?? 0 };
  });
}

const getCachedVercelAnalytics = unstable_cache(
  async (): Promise<VercelAnalyticsData | null> => {
    const config = getConfig();
    if (!config) return null;

    const now = new Date();
    const todayUtc = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
    const sinceMs = todayUtc - (ANALYTICS_RANGE_DAYS - 1) * DAY_MS;
    const since = new Date(sinceMs).toISOString();
    const until = now.toISOString();

    const [
      dailyRows,
      totalRows,
      pageRows,
      countryRows,
      referrerRows,
      projectRows,
      deviceRows,
    ] = await Promise.all([
      queryAggregate(config, { by: 'day', since, until }),
      // Production is the default filter, so grouping by environment returns a single
      // row with unique visitors for the whole range (summing daily visitors would overcount).
      queryAggregate(config, { by: 'environment', since, until }),
      queryAggregate(config, { by: 'requestPath', since, until, limit: TOP_LIMIT }),
      queryAggregate(config, { by: 'country', since, until, limit: TOP_LIMIT }),
      queryAggregate(config, { by: 'referrerHostname', since, until, limit: TOP_LIMIT }),
      queryAggregate(config, {
        by: 'requestPath',
        since,
        until,
        limit: TOP_LIMIT,
        filter: `startswith(requestPath, '${PROJECT_PATH_PREFIX}')`,
      }),
      queryAggregate(config, { by: 'deviceType', since, until }),
    ]);

    const projectTitles = await getProjectTitles(projectRows);

    const totals = totalRows.reduce<VercelAnalyticsData['totals']>(
      (acc, row) => ({
        pageviews: acc.pageviews + (row.pageviews ?? 0),
        visitors: acc.visitors + (row.visitors ?? 0),
      }),
      { pageviews: 0, visitors: 0 }
    );

    return {
      rangeDays: ANALYTICS_RANGE_DAYS,
      totals,
      daily: buildDaily(dailyRows, sinceMs),
      topPages: toBarItems(pageRows, 'requestPath'),
      topCountries: toBarItems(countryRows, 'country', { formatLabel: countryName }),
      topReferrers: toBarItems(referrerRows, 'referrerHostname', { emptyLabel: 'Direct' }),
      topProjects: toBarItems(projectRows, 'requestPath', {
        formatLabel: (path) => {
          const slug = slugFromPath(path);
          return (slug && projectTitles.get(slug)) || path;
        },
      }),
      devices: toBarItems(deviceRows, 'deviceType', {
        formatLabel: (device) => DEVICE_LABELS[device] ?? device,
        metric: 'visitors',
      }),
    };
  },
  ['vercel-web-analytics'],
  { revalidate: 900 }
);

export async function getVercelAnalytics(): Promise<VercelAnalyticsResult> {
  await checkAuth();
  try {
    const data = await getCachedVercelAnalytics();
    return data ? { status: 'ok', data } : { status: 'not-configured' };
  } catch (error) {
    Sentry.captureException(error);
    Sentry.logger.error(Sentry.logger.fmt`Failed to load Vercel Web Analytics: ${String(error)}`);
    return { status: 'error' };
  }
}
