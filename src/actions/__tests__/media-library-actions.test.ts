const mockCheckAuth = jest.fn()
const mockExecute = jest.fn()
const mockSearchCalls: { expression: string; cursor?: string }[] = []
const mockDeleteResources = jest.fn()
const mockSubFolders = jest.fn()
const mockDeleteFolder = jest.fn()

jest.mock('@/lib/check-auth', () => ({
  checkAuth: () => mockCheckAuth(),
}))

jest.mock('@/utils/handle-error', () => ({
  handleError: jest.fn(),
}))

// Minimal chainable stand-in for cloudinary.search
jest.mock('@/lib/cloudinary', () => {
  const createQuery = (call: { expression: string; cursor?: string }) => {
    const query = {
      max_results: () => query,
      next_cursor: (cursor: string) => {
        call.cursor = cursor
        return query
      },
      execute: () => {
        mockSearchCalls.push({ ...call })
        return mockExecute(call.expression, call.cursor)
      },
    }
    return query
  }
  return {
    __esModule: true,
    default: {
      search: { expression: (expression: string) => createQuery({ expression }) },
      api: {
        delete_resources: (...args: unknown[]) => mockDeleteResources(...args),
        sub_folders: (...args: unknown[]) => mockSubFolders(...args),
        delete_folder: (...args: unknown[]) => mockDeleteFolder(...args),
      },
    },
  }
})

import { deleteFolder } from '../media-library-actions'

const resource = (public_id: string, resource_type = 'image', type = 'upload') => ({
  public_id,
  resource_type,
  type,
})

describe('deleteFolder', () => {
  beforeEach(() => {
    jest.clearAllMocks()
    mockSearchCalls.length = 0
    mockCheckAuth.mockResolvedValue({ user: { isAdmin: true } })
    mockDeleteResources.mockResolvedValue({ deleted: {} })
    mockSubFolders.mockResolvedValue({ folders: [] })
    mockDeleteFolder.mockResolvedValue({})
  })

  it('deletes each resource type with its own resource_type and type', async () => {
    mockExecute.mockImplementation((expression: string) =>
      Promise.resolve(
        expression.startsWith('asset_folder:')
          ? { resources: [resource('docs/sub/clip', 'video')] }
          : { resources: [resource('docs/a'), resource('docs/cv', 'raw')] },
      ),
    )

    const result = await deleteFolder('docs')

    expect(result).toBeUndefined()
    expect(mockDeleteResources).toHaveBeenCalledTimes(3)
    expect(mockDeleteResources).toHaveBeenCalledWith(['docs/sub/clip'], {
      resource_type: 'video',
      type: 'upload',
    })
    expect(mockDeleteResources).toHaveBeenCalledWith(['docs/a'], {
      resource_type: 'image',
      type: 'upload',
    })
    expect(mockDeleteResources).toHaveBeenCalledWith(['docs/cv'], {
      resource_type: 'raw',
      type: 'upload',
    })
    expect(mockDeleteFolder).toHaveBeenCalledWith('docs')
  })

  it('does not search again after deleting, even if the index is stale', async () => {
    // The search index keeps returning the same asset after it was deleted
    mockExecute.mockResolvedValue({ resources: [resource('docs/stale')] })

    await deleteFolder('docs')

    expect(mockSearchCalls).toHaveLength(2)
    // Duplicates across both searches are deleted once
    expect(mockDeleteResources).toHaveBeenCalledTimes(1)
    expect(mockDeleteResources).toHaveBeenCalledWith(['docs/stale'], {
      resource_type: 'image',
      type: 'upload',
    })
  })

  it('follows next_cursor and deletes in batches of 100', async () => {
    const page1 = Array.from({ length: 120 }, (_, i) => resource(`docs/img-${i}`))
    const page2 = Array.from({ length: 30 }, (_, i) => resource(`docs/img-${120 + i}`))
    mockExecute.mockImplementation((expression: string, cursor?: string) => {
      if (expression.startsWith('asset_folder:')) return Promise.resolve({ resources: [] })
      return Promise.resolve(
        cursor ? { resources: page2 } : { resources: page1, next_cursor: 'cursor-2' },
      )
    })

    await deleteFolder('docs')

    expect(mockSearchCalls.filter((call) => call.cursor === 'cursor-2')).toHaveLength(1)
    expect(mockDeleteResources).toHaveBeenCalledTimes(2)
    expect(mockDeleteResources.mock.calls[0][0]).toHaveLength(100)
    expect(mockDeleteResources.mock.calls[1][0]).toHaveLength(50)
  })

  it('deletes subfolders bottom-up', async () => {
    mockExecute.mockResolvedValue({ resources: [] })
    mockSubFolders.mockImplementation((path: string) =>
      Promise.resolve(path === 'docs' ? { folders: [{ path: 'docs/sub' }] } : { folders: [] }),
    )

    await deleteFolder('docs')

    expect(mockDeleteResources).not.toHaveBeenCalled()
    expect(mockDeleteFolder.mock.calls.map((call) => call[0])).toEqual(['docs/sub', 'docs'])
  })

  it('returns an error message when a folder cannot be deleted', async () => {
    mockExecute.mockResolvedValue({ resources: [] })
    mockDeleteFolder.mockRejectedValue(new Error('Folder is not empty'))

    const result = await deleteFolder('docs')

    expect(result).toEqual({ message: 'Could not delete the folder.' })
  })

  it('does nothing for non-admin users', async () => {
    mockCheckAuth.mockResolvedValue({ user: { isAdmin: false } })

    await deleteFolder('docs')

    expect(mockSearchCalls).toHaveLength(0)
    expect(mockDeleteFolder).not.toHaveBeenCalled()
  })
})
