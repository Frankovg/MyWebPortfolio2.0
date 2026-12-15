'use client';

import dynamic from 'next/dynamic';

// Recharts measures the DOM, so the charts are rendered on the client only.
export const DailyVisitsChart = dynamic(
  () => import('./daily-visits-chart').then((mod) => ({ default: mod.DailyVisitsChart })),
  { ssr: false }
);

export const HorizontalBarChartCard = dynamic(
  () =>
    import('./horizontal-bar-chart-card').then((mod) => ({
      default: mod.HorizontalBarChartCard,
    })),
  { ssr: false }
);
