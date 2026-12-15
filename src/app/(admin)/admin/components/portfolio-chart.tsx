'use client';

import { useMemo } from 'react';

import { type ICategoryWithProjectsAdmin } from '@/lib/types';

import { HorizontalBarChartCard } from './horizontal-bar-chart-card';

export function PortfolioChart({
  categories,
}: {
  categories: ICategoryWithProjectsAdmin[];
}) {
  const items = useMemo(
    () =>
      categories.map((category) => ({
        label: category.name,
        value: category.projects.length,
      })),
    [categories]
  );

  const totalProjects = useMemo(
    () => items.reduce((acc, item) => acc + item.value, 0),
    [items]
  );

  return (
    <HorizontalBarChartCard
      title='Projects per category'
      description={
        <>
          Total projects: <span className='font-semibold text-lg'>{totalProjects}</span>
        </>
      }
      footer='*This chart includes hidden projects'
      items={items}
      emptyMessage='No projects yet.'
    />
  );
}
