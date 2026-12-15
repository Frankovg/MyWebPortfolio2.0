'use server'

import { MAX_FILE_SIZE } from '@/app/(admin)/admin/media-library/constants/constants'
import { SAMPLE_ACTION } from '@/lib/action-constants'
import { checkAuth } from '@/lib/check-auth'
import cloudinary from '@/lib/cloudinary'
import { handleError } from '@/utils/handle-error'

import type { MediaFolder, MediaLibraryData } from '@/app/(admin)/admin/media-library/types/types'
import type { MediaResource } from '@/lib/types'

// Escapes a value used inside double quotes in a Cloudinary search expression
function escapeQuotedSearchValue(value: string) {
  return value.replace(/[\\"*]/g, '\\$&')
}

// Escapes a bare (unquoted) term in a Cloudinary search expression, so it can be
// combined with a trailing `*` for prefix searches
function escapeSearchTerm(value: string) {
  return value.replace(/[!(){}[\]*^~?:\\=&><"\s]/g, '\\$&')
}

type SearchedResource = {
  public_id: string
  resource_type: string
  type: string
}

const SEARCH_PAGE_SIZE = 500
const DELETE_BATCH_SIZE = 100

// Returns every resource matching the expression, following next_cursor pagination
async function searchAllResources(expression: string): Promise<SearchedResource[]> {
  const resources: SearchedResource[] = []
  let nextCursor: string | undefined

  do {
    let query = cloudinary.search.expression(expression).max_results(SEARCH_PAGE_SIZE)
    if (nextCursor) query = query.next_cursor(nextCursor)

    const result = await query.execute()
    resources.push(
      ...result.resources.map((r: SearchedResource) => ({
        public_id: r.public_id,
        resource_type: r.resource_type,
        type: r.type,
      })),
    )
    nextCursor = result.next_cursor
  } while (nextCursor)

  return resources
}

// delete_resources only removes one resource_type/type pair per call (default: image/upload)
// and accepts at most 100 public IDs, so group and chunk the resources accordingly
async function deleteResourcesByType(resources: SearchedResource[]) {
  const groups = new Map<string, { resourceType: string; type: string; ids: Set<string> }>()
  for (const resource of resources) {
    const key = `${resource.resource_type}:${resource.type}`
    const group = groups.get(key) ?? {
      resourceType: resource.resource_type,
      type: resource.type,
      ids: new Set<string>(),
    }
    group.ids.add(resource.public_id)
    groups.set(key, group)
  }

  for (const { resourceType, type, ids } of groups.values()) {
    const publicIds = [...ids]
    for (let i = 0; i < publicIds.length; i += DELETE_BATCH_SIZE) {
      await cloudinary.api.delete_resources(publicIds.slice(i, i + DELETE_BATCH_SIZE), {
        resource_type: resourceType,
        type,
      })
    }
  }
}

export async function getMediaLibraryData(
  folder: string,
): Promise<MediaLibraryData | { message: string }> {
  const session = await checkAuth()
  if (!session?.user) {
    return { message: 'Unauthorized.' }
  }

  try {
    if (!folder) {
      const [foldersResult, searchResult] = await Promise.all([
        cloudinary.api.root_folders(),
        cloudinary.search.expression('asset_folder=""').max_results(100).execute(),
      ])

      const resources: MediaResource[] = searchResult.resources.map(
        (r: Record<string, unknown>) => ({
          public_id: r.public_id,
          secure_url: r.secure_url,
          format: r.format,
          width: r.width,
          height: r.height,
          bytes: r.bytes,
          created_at: r.created_at,
          resource_type: r.resource_type,
        }),
      )

      return {
        resources,
        folders: foldersResult.folders.map((f: { name: string; path: string }) => ({
          name: f.name,
          path: f.path,
        })),
        currentFolder: '',
      }
    }

    const [searchResult, foldersResult] = await Promise.all([
      cloudinary.search
        .expression(`asset_folder="${escapeQuotedSearchValue(folder)}"`)
        .max_results(100)
        .execute(),
      cloudinary.api.sub_folders(folder).catch(() => ({ folders: [] })),
    ])

    const resources: MediaResource[] = searchResult.resources.map((r: Record<string, unknown>) => ({
      public_id: r.public_id,
      secure_url: r.secure_url,
      format: r.format,
      width: r.width,
      height: r.height,
      bytes: r.bytes,
      created_at: r.created_at,
      resource_type: r.resource_type,
    }))

    const folders: MediaFolder[] = foldersResult.folders.map(
      (f: { name: string; path: string }) => ({
        name: f.name,
        path: f.path,
      }),
    )

    return { resources, folders, currentFolder: folder }
  } catch (error) {
    handleError(error, 'Error fetching media library data:')
    return { message: 'Could not fetch media library data.' }
  }
}

export async function uploadMedia(
  formData: FormData,
): Promise<{ message: string } | { success: true; resource: MediaResource }> {
  const session = await checkAuth()
  if (!session?.user.isAdmin) {
    return { message: SAMPLE_ACTION }
  }

  const file = formData.get('file') as File | null
  const folder = formData.get('folder') as string

  if (!file || !(file instanceof File)) {
    return { message: 'No file provided.' }
  }

  if (!file.type.startsWith('image/') && file.type !== 'application/pdf') {
    return { message: 'Only image and PDF files are allowed.' }
  }

  if (file.size > MAX_FILE_SIZE) {
    return { message: 'File size must be less than 4.5MB.' }
  }

  try {
    const bytes = await file.arrayBuffer()
    const buffer = Buffer.from(bytes)
    const base64 = buffer.toString('base64')
    const dataUri = `data:${file.type};base64,${base64}`

    const result = await cloudinary.uploader.upload(dataUri, {
      asset_folder: folder || undefined,
    })

    return {
      success: true,
      resource: {
        public_id: result.public_id,
        secure_url: result.secure_url,
        format: result.format,
        width: result.width,
        height: result.height,
        bytes: result.bytes,
        created_at: result.created_at,
        resource_type: result.resource_type,
      },
    }
  } catch (error) {
    handleError(error, 'Error uploading media:')
    return { message: 'Could not upload the file.' }
  }
}

export async function deleteMedia(publicId: string): Promise<{ message: string } | void> {
  const session = await checkAuth()
  if (!session?.user.isAdmin) {
    return { message: SAMPLE_ACTION }
  }

  if (!publicId) {
    return { message: 'Invalid resource ID.' }
  }

  try {
    const result = await cloudinary.uploader.destroy(publicId)
    if (result.result !== 'ok') {
      return { message: 'Could not delete the resource.' }
    }
  } catch (error) {
    handleError(error, 'Error deleting media:')
    return { message: 'Could not delete the resource.' }
  }
}

export async function createFolder(
  folderPath: string,
): Promise<{ message: string } | { success: true }> {
  const session = await checkAuth()
  if (!session?.user.isAdmin) {
    return { message: SAMPLE_ACTION }
  }

  const name = folderPath.trim()
  if (!name) {
    return { message: 'Folder name is required.' }
  }

  try {
    await cloudinary.api.create_folder(name)
    return { success: true }
  } catch (error) {
    handleError(error, 'Error creating folder:')
    return { message: 'Could not create the folder.' }
  }
}

export async function renameFolder(
  fromPath: string,
  toPath: string,
): Promise<{ message: string } | { success: true }> {
  const session = await checkAuth()
  if (!session?.user.isAdmin) {
    return { message: SAMPLE_ACTION }
  }

  if (!fromPath.trim() || !toPath.trim()) {
    return { message: 'Folder name is required.' }
  }

  try {
    await cloudinary.api.rename_folder(fromPath, toPath)
    return { success: true }
  } catch (error) {
    handleError(error, 'Error renaming folder:')
    return { message: 'Could not rename the folder.' }
  }
}

export async function deleteFolder(folderPath: string): Promise<{ message: string } | void> {
  const session = await checkAuth()
  if (!session?.user.isAdmin) {
    return { message: SAMPLE_ACTION }
  }

  if (!folderPath.trim()) {
    return { message: 'Folder path is required.' }
  }

  try {
    // Collect every resource once (subfolders + this folder) instead of re-searching after
    // each delete: the search index is eventually consistent, and assets that delete_resources
    // skipped (videos, raw files) would keep showing up and loop forever.
    const [nestedResources, directResources] = await Promise.all([
      searchAllResources(`asset_folder:${escapeSearchTerm(folderPath)}/*`),
      searchAllResources(`asset_folder="${escapeQuotedSearchValue(folderPath)}"`),
    ])

    await deleteResourcesByType([...nestedResources, ...directResources])

    // Delete subfolders bottom-up; delete_folder fails if anything is left, which is reported below
    const deleteFoldersRecursive = async (path: string) => {
      const subs = await cloudinary.api.sub_folders(path).catch(() => ({ folders: [] }))
      for (const sub of subs.folders) {
        await deleteFoldersRecursive(sub.path)
      }
      await cloudinary.api.delete_folder(path)
    }

    await deleteFoldersRecursive(folderPath)
  } catch (error) {
    handleError(error, 'Error deleting folder:')
    return { message: 'Could not delete the folder.' }
  }
}

export async function searchMedia(
  query: string,
  folder: string,
): Promise<{ resources: MediaResource[] } | { message: string }> {
  const session = await checkAuth()
  if (!session?.user) {
    return { message: 'Unauthorized.' }
  }

  const term = query.trim()
  if (!term) {
    return { message: 'Search query is required.' }
  }

  try {
    const nameFilter = `display_name=${escapeSearchTerm(term)}*`
    const expression = folder
      ? `asset_folder:${escapeSearchTerm(folder)}/* AND ${nameFilter}`
      : nameFilter

    const result = await cloudinary.search.expression(expression).max_results(50).execute()

    const resources: MediaResource[] = result.resources.map((r: Record<string, unknown>) => ({
      public_id: r.public_id,
      secure_url: r.secure_url,
      format: r.format,
      width: r.width,
      height: r.height,
      bytes: r.bytes,
      created_at: r.created_at,
      resource_type: r.resource_type,
    }))

    return { resources }
  } catch (error) {
    handleError(error, 'Error searching media:')
    return { message: 'Could not search media.' }
  }
}
