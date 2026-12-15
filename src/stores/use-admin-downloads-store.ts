import { create } from 'zustand'

import { addFile, deleteFile, editFile } from '@/actions/index'
import { showErrorMessage } from '@/utils/showErrorMessage'

import type { Download } from '@/generated/prisma/client'
import type { DownloadEssentials } from '@/lib/types'

// Admin downloads (published or not) with optimistic CRUD. Seeded by
// AdminDownloadsInitializer on the admin downloads page; the public site uses
// useDownloadsStore, which only holds published files.
type AdminDownloadsState = {
  downloads: Download[]
  originalDownloads: Download[]
  isHydrated: boolean
}

type AdminDownloadsActions = {
  setDownloads: (downloads: Download[]) => void
  applyOptimisticAdd: (newFile: DownloadEssentials) => void
  applyOptimisticEdit: (downloadId: string, download: DownloadEssentials) => void
  applyOptimisticDelete: (downloadId: string) => void
  rollback: () => void
  addNewFile: (newFile: DownloadEssentials) => Promise<void>
  handleEditFile: (downloadId: string, download: DownloadEssentials) => Promise<void>
  handleDeleteFile: (downloadId: string) => Promise<void>
  reset: () => void
}

type AdminDownloadsStore = AdminDownloadsState & AdminDownloadsActions

const initialState: AdminDownloadsState = {
  downloads: [],
  originalDownloads: [],
  isHydrated: false,
}

export const useAdminDownloadsStore = create<AdminDownloadsStore>((set, get) => ({
  ...initialState,

  setDownloads: (downloads) =>
    set({
      downloads,
      originalDownloads: downloads,
      isHydrated: true,
    }),

  applyOptimisticAdd: (newFile) =>
    set((state) => {
      const now = new Date()
      return {
        originalDownloads: state.downloads,
        downloads: [
          ...state.downloads,
          {
            ...newFile,
            id: Math.random().toString(),
            createdAt: now,
            updatedAt: now,
          },
        ],
      }
    }),

  applyOptimisticEdit: (downloadId, download) =>
    set((state) => ({
      originalDownloads: state.downloads,
      downloads: state.downloads.map((d) =>
        d.id === downloadId ? { ...d, ...download, updatedAt: new Date() } : d,
      ),
    })),

  applyOptimisticDelete: (downloadId) =>
    set((state) => ({
      originalDownloads: state.downloads,
      downloads: state.downloads.filter((d) => d.id !== downloadId),
    })),

  rollback: () =>
    set((state) => ({
      downloads: state.originalDownloads,
    })),

  addNewFile: async (newFile) => {
    const { applyOptimisticAdd, rollback } = get()

    applyOptimisticAdd(newFile)

    const error = await addFile(newFile)
    if (error) {
      rollback()
      showErrorMessage(error)
    }
  },

  handleEditFile: async (downloadId, download) => {
    const { applyOptimisticEdit, rollback } = get()

    applyOptimisticEdit(downloadId, download)

    const error = await editFile(downloadId, download)
    if (error) {
      rollback()
      showErrorMessage(error)
    }
  },

  handleDeleteFile: async (downloadId) => {
    const { applyOptimisticDelete, rollback } = get()

    applyOptimisticDelete(downloadId)

    const error = await deleteFile(downloadId)
    if (error) {
      rollback()
      showErrorMessage(error)
    }
  },

  reset: () => set(initialState),
}))
