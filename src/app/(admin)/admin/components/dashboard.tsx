import { getDownloadsContent, getUsersAdmin } from '@/lib/server-utils-admin';
import { getCategoriesForChart } from '@/lib/server-utils-public';
import { getVercelAnalytics } from '@/lib/vercel-analytics';

import { DailyVisitsChart, HorizontalBarChartCard } from './analytics-charts-loader';
import { AnalyticsStatCard, AnalyticsUnavailableCard } from './analytics-stat-card';
import { DownloadFiles } from './download-files';
import PortfolioChartLoader from './portfolio-chart-loader';
import { SampleAccountStatus } from './sample-account-status';

export async function Dashboard() {
  const [categories, users, downloads, analytics] = await Promise.all([
    getCategoriesForChart(),
    getUsersAdmin(),
    getDownloadsContent(),
    getVercelAnalytics(),
  ]);

  if (!categories || !users || !downloads) {
    throw new Error('Error fetching the dashboard.');
  }

  const sampleAccountInfo = users.find((user) => !user.isAdmin);
  const data = analytics.status === 'ok' ? analytics.data : null;
  const rangeLabel = data ? `Last ${data.rangeDays} days` : '';

  return (
    <div className='grid grid-cols-1 gap-4 1170:grid-cols-3'>
      {data ? (
        <>
          <AnalyticsStatCard
            title='Page views'
            value={data.totals.pageviews}
            description={rangeLabel}
          />
          <AnalyticsStatCard
            title='Unique visitors'
            value={data.totals.visitors}
            description={rangeLabel}
          />
        </>
      ) : (
        <div className='1170:col-span-2'>
          <AnalyticsUnavailableCard
            reason={analytics.status === 'error' ? 'error' : 'not-configured'}
          />
        </div>
      )}
      {sampleAccountInfo && <SampleAccountStatus account={sampleAccountInfo} />}

      <div className='1170:col-span-2'>
        {data ? (
          <DailyVisitsChart daily={data.daily} rangeDays={data.rangeDays} />
        ) : (
          <PortfolioChartLoader categories={categories} />
        )}
      </div>
      <DownloadFiles downloads={downloads} />

      {data && (
        <div className='grid grid-cols-1 gap-4 1170:col-span-3 1170:grid-cols-2 2xl:grid-cols-3'>
          <PortfolioChartLoader categories={categories} />
          <HorizontalBarChartCard
            title='Most viewed projects'
            description={`Page views · ${rangeLabel}`}
            items={data.topProjects}
            labelWidth={140}
          />
          <HorizontalBarChartCard
            title='Devices'
            description={`Visitors · ${rangeLabel}`}
            items={data.devices}
          />
          <HorizontalBarChartCard
            title='Top pages'
            description={`Page views · ${rangeLabel}`}
            items={data.topPages}
          />
          <HorizontalBarChartCard
            title='Top countries'
            description={`Page views · ${rangeLabel}`}
            items={data.topCountries}
          />
          <HorizontalBarChartCard
            title='Top referrers'
            description={`Page views · ${rangeLabel}`}
            items={data.topReferrers}
          />
        </div>
      )}
    </div>
  );
}
