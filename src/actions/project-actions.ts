'use server'

import { revalidatePath, revalidateTag } from 'next/cache'
import { redirect } from 'next/navigation'

import { SAMPLE_ACTION } from '@/lib/action-constants'
import { checkAuth } from '@/lib/check-auth'
import prisma from '@/lib/db'
import { getCategoryById, getProjectById } from '@/lib/server-utils-admin'
import { CACHE_TAGS } from '@/lib/server-utils-public'
import { ProjectEssentials } from '@/lib/types'
import { sleep } from '@/lib/utils'
import { categoryIdSchema, projectFormSchema, projectIdSchema } from '@/lib/validations'
import { handleError } from '@/utils/handle-error'

import type { Prisma } from '@/generated/prisma/client'

export async function addProject(project: ProjectEssentials, categoryId: string) {
  if (process.env.NODE_ENV === 'development') {
    await sleep(1000)
  }
  const session = await checkAuth()
  if (!session?.user.isAdmin) {
    return {
      message: SAMPLE_ACTION,
    }
  }
  const validatedProject = projectFormSchema.safeParse(project)
  if (!validatedProject.success) {
    return {
      message: 'Invalid project data.',
    }
  }
  const validateCategoryId = categoryIdSchema.safeParse(categoryId)
  if (!validateCategoryId.success) {
    return {
      message: 'Invalid category data.',
    }
  }

  const category = await getCategoryById(validateCategoryId.data)
  if (!category) {
    return {
      message: 'Category not found.',
    }
  }

  try {
    await prisma.project.create({
      data: {
        ...validatedProject.data,
        categoryId: validateCategoryId.data,
        gallery: {
          create: validatedProject.data.gallery.map((item) => ({
            imageUrl: item.imageUrl,
            alt: item.alt,
            description: item.description,
          })),
        },
        techStack: {
          connect: validatedProject.data.techStack.map((tech) => ({
            value: tech.value,
          })),
        },
        roles: {
          create: validatedProject.data.roles.map((role) => ({
            label: role.label,
            value: role.value,
            percentage: role.percentage,
          })),
        },
      },
    })
  } catch (error) {
    handleError(error, 'Error adding project:')
    return {
      message: 'Could not add project.',
    }
  }
  revalidateTag(CACHE_TAGS.categories, 'max')
  revalidateTag(CACHE_TAGS.projects, 'max')
  revalidatePath('/', 'layout')
  redirect(`/admin/portfolio?category=${category.value}`)
}

export async function editProject(
  projectId: string,
  project: ProjectEssentials,
  categoryId: string,
) {
  if (process.env.NODE_ENV === 'development') {
    await sleep(1000)
  }

  const session = await checkAuth()
  if (!session?.user.isAdmin) {
    return {
      message: SAMPLE_ACTION,
    }
  }

  const category = await getCategoryById(categoryId)
  if (!category) {
    return {
      message: 'Category not found.',
    }
  }

  const validatedProjectId = projectIdSchema.safeParse(projectId)
  if (!validatedProjectId.success) {
    return {
      message: 'Invalid project ID.',
    }
  }
  const validatedProject = projectFormSchema.safeParse(project)
  if (!validatedProject.success) {
    return {
      message: 'Invalid project data.',
    }
  }
  const validateCategoryId = categoryIdSchema.safeParse(categoryId)
  if (!validateCategoryId.success) {
    return {
      message: 'Invalid category data.',
    }
  }

  let found: boolean
  try {
    // The transaction reports whether the project exists: a value returned from inside the
    // callback never reaches the client, so the "not found" case is handled below
    found = await prisma.$transaction(async (tx) => {
      const originalProject = await tx.project.findUnique({
        where: {
          id: validatedProjectId.data,
        },
        include: {
          gallery: true,
          techStack: true,
          roles: true,
        },
      })

      if (!originalProject) {
        return false
      }

      const galleryForComparison = originalProject.gallery.map((item) => ({
        imageUrl: item.imageUrl,
        alt: item.alt,
        description: item.description,
      }))

      const techStackForComparison = originalProject.techStack.map((item) => ({
        value: item.value,
      }))

      const rolesForComparison = originalProject.roles.map((item) => ({
        label: item.label,
        value: item.value,
        percentage: item.percentage,
      }))

      const galleryChanged =
        JSON.stringify(galleryForComparison) !== JSON.stringify(validatedProject.data.gallery)

      const techStackChanged =
        JSON.stringify(techStackForComparison) !== JSON.stringify(validatedProject.data.techStack)

      const rolesChanged =
        JSON.stringify(rolesForComparison) !== JSON.stringify(validatedProject.data.roles)

      const { gallery, techStack, roles, ...scalarData } = validatedProject.data

      const updateData: Prisma.ProjectUncheckedUpdateInput = {
        ...scalarData,
        categoryId: originalProject.categoryId,
      }

      if (galleryChanged) {
        await tx.gallery.deleteMany({
          where: { projectId: validatedProjectId.data },
        })
        updateData.gallery = {
          create: gallery.map((item) => ({
            imageUrl: item.imageUrl,
            alt: item.alt,
            description: item.description,
          })),
        }
      }

      if (techStackChanged) {
        updateData.techStack = {
          set: [],
          connect: techStack.map((tech) => ({
            value: tech.value,
          })),
        }
      }

      if (rolesChanged) {
        await tx.role.deleteMany({
          where: { projectId: validatedProjectId.data },
        })
        updateData.roles = {
          create: roles.map((role) => ({
            label: role.label,
            value: role.value,
            percentage: role.percentage,
          })),
        }
      }

      await tx.project.update({
        where: {
          id: validatedProjectId.data,
        },
        data: updateData,
      })
      return true
    })
  } catch (error) {
    handleError(error, 'Error editing project:')
    return {
      message: 'Could not edit project.',
    }
  }

  if (!found) {
    return {
      message: 'Project not found.',
    }
  }

  revalidateTag(CACHE_TAGS.categories, 'max')
  revalidateTag(CACHE_TAGS.projects, 'max')
  revalidatePath('/', 'layout')
  redirect(`/admin/portfolio?category=${category.value}`)
}

export async function deleteProject(projectId: string) {
  if (process.env.NODE_ENV === 'development') {
    await sleep(1000)
  }
  const session = await checkAuth()
  if (!session?.user.isAdmin) {
    return {
      message: SAMPLE_ACTION,
    }
  }
  const validatedProjectId = projectIdSchema.safeParse(projectId)
  if (!validatedProjectId.success) {
    return {
      message: 'Invalid project ID.',
    }
  }
  const project = await getProjectById(validatedProjectId.data)
  if (!project) {
    return {
      message: 'Project not found.',
    }
  }

  try {
    await prisma.$transaction([
      prisma.gallery.deleteMany({
        where: { projectId: project.id },
      }),
      prisma.role.deleteMany({
        where: { projectId: project.id },
      }),
      prisma.project.update({
        where: { id: project.id },
        data: {
          techStack: {
            set: [],
          },
        },
      }),
      prisma.project.delete({
        where: { id: project.id },
      }),
    ])
  } catch (error) {
    handleError(error, 'Error deleting the project.')
    return {
      message: 'Could not delete project.',
    }
  }
  revalidateTag(CACHE_TAGS.categories, 'max')
  revalidateTag(CACHE_TAGS.projects, 'max')
  revalidatePath('/', 'layout')
}
