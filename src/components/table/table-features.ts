import { tableFeatures } from '@tanstack/react-table'

// Features for plain tables that only render rows (no sorting or filtering).
export const basicTableFeatures = tableFeatures({})

export type BasicTableFeatures = typeof basicTableFeatures
