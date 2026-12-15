'use client';

import { Bar, BarChart, CartesianGrid, XAxis } from 'recharts';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  type ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';

import { CHART_COLOR } from './horizontal-bar-chart-card';

import type { AnalyticsDailyItem } from '@/lib/vercel-analytics';

const chartConfig: ChartConfig = {
  pageviews: { label: 'Page views', color: CHART_COLOR },
  visitors: { label: 'Visitors', color: '#e453bc' },
};

const dateFormatter = new Intl.DateTimeFormat('en', {
  month: 'short',
  day: 'numeric',
  timeZone: 'UTC',
});

function formatDate(value: string) {
  return dateFormatter.format(new Date(`${value}T00:00:00Z`));
}

export function DailyVisitsChart({
  daily,
  rangeDays,
}: {
  daily: AnalyticsDailyItem[];
  rangeDays: number;
}) {
  return (
    <Card className='border-darkPrimary border-2 rounded-md w-full h-full flex flex-col'>
      <CardHeader>
        <CardTitle className='text-xl'>Traffic per day</CardTitle>
        <CardDescription>
          Page views and visitors over the last {rangeDays} days
        </CardDescription>
      </CardHeader>
      <CardContent className='flex-1'>
        <ChartContainer config={chartConfig} className='aspect-auto h-64 w-full'>
          <BarChart accessibilityLayer data={daily} margin={{ left: 4, right: 4 }}>
            <CartesianGrid vertical={false} stroke='#d9d9d91a' />
            <XAxis
              dataKey='date'
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              minTickGap={24}
              tickFormatter={formatDate}
            />
            <ChartTooltip
              cursor={false}
              // Recharts' own `formatter` type clashes with the shadcn override, so it is dropped.
              content={({ formatter: _formatter, ...props }) => (
                <ChartTooltipContent
                  {...props}
                  labelFormatter={(value) => formatDate(String(value))}
                />
              )}
            />
            <Bar dataKey='pageviews' fill='var(--color-pageviews)' radius={[4, 4, 0, 0]} />
            <Bar dataKey='visitors' fill='var(--color-visitors)' radius={[4, 4, 0, 0]} />
          </BarChart>
        </ChartContainer>
      </CardContent>
    </Card>
  );
}
