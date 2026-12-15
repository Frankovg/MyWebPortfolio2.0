import {
  columnFilteringFeature,
  createFilteredRowModel,
  createSortedRowModel,
  filterFns,
  globalFilteringFeature,
  rowSortingFeature,
  sortFns,
  tableFeatures,
} from '@tanstack/react-table'

// Row model factories must be declared after the features they belong to.
export const portfolioTableFeatures = tableFeatures({
  columnFilteringFeature,
  globalFilteringFeature,
  rowSortingFeature,
  filteredRowModel: createFilteredRowModel(),
  sortedRowModel: createSortedRowModel(),
  // Built-in registries are needed by the 'auto' filter and sort functions.
  filterFns,
  sortFns,
})

export type PortfolioTableFeatures = typeof portfolioTableFeatures
