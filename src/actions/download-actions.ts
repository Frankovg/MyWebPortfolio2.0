'use server'

import { revalidatePath, revalidateTag } from 'next/cache'
import { redirect } from 'next/navigation'

import { SAMPLE_ACTION } from '@/lib/action-constants'
import { checkAuth } from '@/lib/check-auth'
import prisma from '@/lib/db'
import { getDownloadFileById } from '@/lib/server-utils-admin'
import { CACHE_TAGS } from '@/lib/server-utils-public'
import { DownloadEssentials } from '@/lib/types'
import { sleep } from '@/lib/utils'
import { downloadFormSchema, downloadIdSchema } from '@/lib/validations'
import { handleError } from '@/utils/handle-error'

export async function addFile(newFile: DownloadEssentials) {
  if (process.env.NODE_ENV === 'development') {
    await sleep(1000)
  }
  const session = await checkAuth()
  if (!session?.user.isAdmin) {
    return {
      message: SAMPLE_ACTION,
    }
  }
  console.warn('NEW FILE ', newFile)

  const validatedFile = downloadFormSchema.safeParse(newFile)
  if (!validatedFile.success) {
    console.warn(validatedFile.error)

    return {
      message: 'Invalid file data.',
    }
  }

  try {
    await prisma.download.create({
      data: {
        ...validatedFile.data,
      },
    })
  } catch (error) {
    handleError(error, 'Error adding a file:')
    return {
      message: 'Could not add the file.',
    }
  }
  revalidateTag(CACHE_TAGS.downloads, 'max')
  revalidatePath('/', 'layout')
  redirect(`/admin/downloads`)
}

export async function editFile(downloadId: string, download: DownloadEssentials) {
  if (process.env.NODE_ENV === 'development') {
    await sleep(1000)
  }

  const session = await checkAuth()
  if (!session?.user.isAdmin) {
    return {
      message: SAMPLE_ACTION,
    }
  }

  const validatedDownloadId = downloadIdSchema.safeParse(downloadId)
  if (!validatedDownloadId.success) {
    return {
      message: 'Invalid download ID.',
    }
  }
  const validatedDownload = downloadFormSchema.safeParse(download)
  if (!validatedDownload.success) {
    return {
      message: 'Invalid download data.',
    }
  }

  let found: boolean
  try {
    // The transaction reports whether the file exists: a value returned from inside the
    // callback never reaches the client, so the "not found" case is handled below
    found = await prisma.$transaction(async (tx) => {
      const originalFile = await tx.download.findUnique({
        where: {
          id: validatedDownloadId.data,
        },
      })

      if (!originalFile) {
        return false
      }

      const updateData = {
        ...validatedDownload.data,
      }

      await tx.download.update({
        where: {
          id: validatedDownloadId.data,
        },
        data: updateData,
      })
      return true
    })
  } catch (error) {
    handleError(error, 'Error editing the file:')
    return {
      message: 'Could not edit the file.',
    }
  }

  if (!found) {
    return {
      message: 'Download not found.',
    }
  }

  revalidateTag(CACHE_TAGS.downloads, 'max')
  revalidatePath('/', 'layout')
  redirect(`/admin/downloads`)
}

export async function deleteFile(downloadId: string) {
  if (process.env.NODE_ENV === 'development') {
    await sleep(1000)
  }
  const session = await checkAuth()
  if (!session?.user.isAdmin) {
    return {
      message: SAMPLE_ACTION,
    }
  }
  const validatedDownloadId = downloadIdSchema.safeParse(downloadId)
  if (!validatedDownloadId.success) {
    return {
      message: 'Invalid download ID.',
    }
  }
  const download = await getDownloadFileById(validatedDownloadId.data)
  if (!download) {
    return {
      message: 'Download not found.',
    }
  }

  try {
    await prisma.$transaction([
      prisma.download.delete({
        where: { id: download.id },
      }),
    ])
  } catch (error) {
    handleError(error, 'Error deleting the file:')
    return {
      message: 'Could not delete the file.',
    }
  }
  revalidateTag(CACHE_TAGS.downloads, 'max')
  revalidatePath('/', 'layout')
}
