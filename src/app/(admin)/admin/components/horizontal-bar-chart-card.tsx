'use client';

import { type ReactNode } from 'react';
import { Bar, BarChart, LabelList, XAxis, YAxis } from 'recharts';

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { type ChartConfig, ChartContainer } from '@/components/ui/chart';

export const CHART_COLOR = '#5cedc1';

const ROW_HEIGHT = 44;
const MAX_LABEL_LENGTH = 22;

const chartConfig: ChartConfig = {
  value: { label: 'Value' },
};

export type HorizontalBarItem = {
  label: string;
  value: number;
};

type HorizontalBarChartCardProps = {
  title: string;
  description?: ReactNode;
  footer?: ReactNode;
  items: HorizontalBarItem[];
  emptyMessage?: string;
  labelWidth?: number;
};

function truncate(value: string) {
  return value.length > MAX_LABEL_LENGTH ? `${value.slice(0, MAX_LABEL_LENGTH - 1)}…` : value;
}

export function HorizontalBarChartCard({
  title,
  description,
  footer,
  items,
  emptyMessage = 'No data yet.',
  labelWidth = 110,
}: HorizontalBarChartCardProps) {
  return (
    <Card className='border-darkPrimary border-2 rounded-md w-full h-full flex flex-col'>
      <CardHeader>
        <CardTitle className='text-xl'>{title}</CardTitle>
        {description && <CardDescription>{description}</CardDescription>}
      </CardHeader>
      <CardContent className='flex-1'>
        {items.length === 0 ? (
          <p className='text-sm text-muted-foreground'>{emptyMessage}</p>
        ) : (
          <ChartContainer
            config={chartConfig}
            className='aspect-auto w-full'
            style={{ height: items.length * ROW_HEIGHT + 16 }}
          >
            <BarChart
              accessibilityLayer
              data={items}
              layout='vertical'
              margin={{ right: 32 }}
              barCategoryGap={8}
            >
              <YAxis
                dataKey='label'
                type='category'
                tickLine={false}
                tickMargin={5}
                axisLine={false}
                width={labelWidth}
                tickFormatter={truncate}
              />
              <XAxis dataKey='value' type='number' hide />
              <Bar dataKey='value' fill={CHART_COLOR} radius={5}>
                <LabelList
                  dataKey='value'
                  position='right'
                  offset={8}
                  className='fill-textPrimary'
                  fontWeight='bold'
                  fontSize={12}
                />
              </Bar>
            </BarChart>
          </ChartContainer>
        )}
      </CardContent>
      {footer && (
        <CardFooter className='flex-col items-start gap-2 text-sm'>
          <div className='text-muted-foreground leading-none'>{footer}</div>
        </CardFooter>
      )}
    </Card>
  );
}
