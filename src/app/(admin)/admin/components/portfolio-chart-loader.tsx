'use client'

import dynamic from 'next/dynamic'

import type { CategoryProjectCount } from '@/lib/types'

const PortfolioChart = dynamic(
  () =>
    import('./portfolio-chart').then((mod) => ({
      default: mod.PortfolioChart,
    })),
  { ssr: false },
)

function PortfolioChartLoader({ categories }: { categories: CategoryProjectCount[] }) {
  return <PortfolioChart categories={categories} />
}

export default PortfolioChartLoader
