'use client'

import { type ReactNode, useEffect, useRef } from 'react'

import { useAdminDownloadsStore } from '@/stores/use-admin-downloads-store'

import type { Download } from '@/generated/prisma/client'

type AdminDownloadsInitializerProps = {
  downloads: Download[]
  children: ReactNode
}

// Wraps the table so the store is seeded before its consumers render (also during SSR).
export function AdminDownloadsInitializer({ downloads, children }: AdminDownloadsInitializerProps) {
  const isFirstRender = useRef(true)
  const setDownloads = useAdminDownloadsStore((state) => state.setDownloads)

  // Sync on first render (before paint) to avoid hydration mismatch
  if (isFirstRender.current) {
    setDownloads(downloads)
    isFirstRender.current = false
  }

  // Sync when downloads prop changes (after navigation/revalidation)
  useEffect(() => {
    setDownloads(downloads)
  }, [downloads, setDownloads])

  return children
}
