const mockCheckAuth = jest.fn()
const mockRedirect = jest.fn()
const mockRevalidateTag = jest.fn()
const mockRevalidatePath = jest.fn()
const mockGetCategoryById = jest.fn()
const mockTx = {
  download: { findUnique: jest.fn(), update: jest.fn() },
  project: { findUnique: jest.fn(), update: jest.fn() },
  gallery: { deleteMany: jest.fn() },
  role: { deleteMany: jest.fn() },
}

jest.mock('@/lib/check-auth', () => ({
  checkAuth: () => mockCheckAuth(),
}))

jest.mock('@/lib/db', () => ({
  __esModule: true,
  default: {
    $transaction: (callback: (tx: typeof mockTx) => unknown) => callback(mockTx),
  },
}))

jest.mock('@/lib/server-utils-admin', () => ({
  getCategoryById: (...args: unknown[]) => mockGetCategoryById(...args),
  getDownloadFileById: jest.fn(),
  getProjectById: jest.fn(),
}))

jest.mock('@/lib/server-utils-public', () => ({
  CACHE_TAGS: { categories: 'categories', projects: 'projects', downloads: 'downloads' },
}))

jest.mock('next/cache', () => ({
  revalidateTag: (...args: unknown[]) => mockRevalidateTag(...args),
  revalidatePath: (...args: unknown[]) => mockRevalidatePath(...args),
}))

jest.mock('next/navigation', () => ({
  redirect: (url: string) => mockRedirect(url),
}))

jest.mock('@/utils/handle-error', () => ({
  handleError: jest.fn(),
}))

const mockCategoryIdSafeParse = jest.fn()

// These tests are about the transaction result, so validation passes through
// (the category ID check can be made to fail per test)
jest.mock('@/lib/validations', () => {
  const passThrough = { safeParse: (data: unknown) => ({ success: true, data }) }
  return {
    downloadFormSchema: passThrough,
    downloadIdSchema: passThrough,
    projectFormSchema: passThrough,
    projectIdSchema: passThrough,
    categoryIdSchema: { safeParse: (data: unknown) => mockCategoryIdSafeParse(data) },
  }
})

import { editFile } from '../download-actions'
import { editProject } from '../project-actions'

import type { DownloadEssentials, ProjectEssentials } from '@/lib/types'

const download = { name: 'CV' } as unknown as DownloadEssentials
const project = {
  title: 'Project',
  gallery: [],
  techStack: [],
  roles: [],
} as unknown as ProjectEssentials

describe('edit actions inside a transaction', () => {
  beforeEach(() => {
    jest.clearAllMocks()
    mockCheckAuth.mockResolvedValue({ user: { isAdmin: true } })
    mockGetCategoryById.mockResolvedValue({ id: 'cat-1', value: 'web-development' })
    mockCategoryIdSafeParse.mockImplementation((data: unknown) => ({ success: true, data }))
  })

  describe('editFile', () => {
    it('returns "Download not found." and does not redirect when the file is missing', async () => {
      mockTx.download.findUnique.mockResolvedValue(null)

      const result = await editFile('missing-id', download)

      expect(result).toEqual({ message: 'Download not found.' })
      expect(mockTx.download.update).not.toHaveBeenCalled()
      expect(mockRevalidateTag).not.toHaveBeenCalled()
      expect(mockRedirect).not.toHaveBeenCalled()
    })

    it('updates, revalidates and redirects when the file exists', async () => {
      mockTx.download.findUnique.mockResolvedValue({ id: 'file-1' })

      await editFile('file-1', download)

      expect(mockTx.download.update).toHaveBeenCalledTimes(1)
      expect(mockRevalidateTag).toHaveBeenCalledWith('downloads', 'max')
      expect(mockRedirect).toHaveBeenCalledWith('/admin/downloads')
    })
  })

  describe('editProject', () => {
    it('returns "Project not found." and does not redirect when the project is missing', async () => {
      mockTx.project.findUnique.mockResolvedValue(null)

      const result = await editProject('missing-id', project, 'cat-1')

      expect(result).toEqual({ message: 'Project not found.' })
      expect(mockTx.project.update).not.toHaveBeenCalled()
      expect(mockRevalidateTag).not.toHaveBeenCalled()
      expect(mockRedirect).not.toHaveBeenCalled()
    })

    const storedProject = {
      id: 'project-1',
      categoryId: 'cat-1',
      category: { value: 'web-development' },
      gallery: [],
      techStack: [],
      roles: [],
    }

    it('updates, revalidates and redirects to the stored category', async () => {
      mockTx.project.findUnique.mockResolvedValue(storedProject)

      await editProject('project-1', project, 'cat-1')

      expect(mockTx.project.update).toHaveBeenCalledTimes(1)
      expect(mockTx.project.update.mock.calls[0][0].data.categoryId).toBe('cat-1')
      expect(mockRevalidateTag).toHaveBeenCalledWith('projects', 'max')
      expect(mockRedirect).toHaveBeenCalledWith('/admin/portfolio?category=web-development')
    })

    it('does not touch the database when the category ID is invalid', async () => {
      mockCategoryIdSafeParse.mockReturnValue({ success: false })

      const result = await editProject('project-1', project, 'not-a-cuid')

      expect(result).toEqual({ message: 'Invalid category data.' })
      expect(mockGetCategoryById).not.toHaveBeenCalled()
      expect(mockTx.project.findUnique).not.toHaveBeenCalled()
    })

    it('rejects a category that does not match the stored one', async () => {
      mockTx.project.findUnique.mockResolvedValue(storedProject)

      const result = await editProject('project-1', project, 'cat-2')

      expect(result).toEqual({ message: 'Invalid category data.' })
      expect(mockTx.project.update).not.toHaveBeenCalled()
      expect(mockRevalidateTag).not.toHaveBeenCalled()
      expect(mockRedirect).not.toHaveBeenCalled()
    })
  })
})
