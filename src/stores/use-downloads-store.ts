import { create } from 'zustand'

import type { Download } from '@/generated/prisma/client'

// Published downloads for the public site (navbar, footer, CV links). Seeded by
// DownloadsInitializer in the root layout. The admin CMS uses
// useAdminDownloadsStore instead, which also holds unpublished files.
type DownloadsState = {
  downloads: Download[]
  isHydrated: boolean
}

type DownloadsActions = {
  setDownloads: (downloads: Download[]) => void
}

export const useDownloadsStore = create<DownloadsState & DownloadsActions>((set) => ({
  downloads: [],
  isHydrated: false,

  setDownloads: (downloads) => set({ downloads, isHydrated: true }),
}))
