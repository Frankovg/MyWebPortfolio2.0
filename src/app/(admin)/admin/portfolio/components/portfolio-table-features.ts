import {
  columnFilteringFeature,
  createFilteredRowModel,
  createSortedRowModel,
  filterFn_equals,
  globalFilteringFeature,
  rowSortingFeature,
  sortFn_alphanumeric,
  sortFn_text,
  tableFeatures,
} from '@tanstack/react-table'

// Row model factories must be declared after the features they belong to.
export const portfolioTableFeatures = tableFeatures({
  columnFilteringFeature,
  globalFilteringFeature,
  rowSortingFeature,
  filteredRowModel: createFilteredRowModel(),
  sortedRowModel: createSortedRowModel(),
  // Only the built-ins that 'auto' resolves to for these columns:
  // 'equals' for the boolean 'published' filter, 'alphanumeric'/'text' for string sorting.
  // The global filter uses a custom function, so it needs no registry entry.
  filterFns: { equals: filterFn_equals },
  sortFns: { alphanumeric: sortFn_alphanumeric, text: sortFn_text },
})

export type PortfolioTableFeatures = typeof portfolioTableFeatures
