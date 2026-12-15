import 'server-only'
import { unstable_cache } from 'next/cache'

import prisma from './db'

import type { Project, user as User } from '@/generated/prisma/client'

export const CACHE_TAGS = {
  categories: 'categories',
  projects: 'projects',
  downloads: 'downloads',
} as const

const CACHE_DURATION = {
  categories: 604800,
  projects: 604800,
  downloads: 604800,
} as const

export const getCategories = unstable_cache(
  async () => {
    const categories = await prisma.category.findMany({
      orderBy: {
        name: 'desc',
      },
      include: {
        projects: {
          where: {
            published: true,
          },
          include: {
            techStack: true,
          },
          orderBy: {
            date: 'desc',
          },
        },
      },
    })
    return categories
  },
  ['categories'],
  { revalidate: CACHE_DURATION.categories, tags: [CACHE_TAGS.categories] },
)

export const getCategoriesForChart = unstable_cache(
  async () => {
    // The chart only needs how many projects (published or not) each category has:
    // count them in the database instead of loading every project row.
    const categories = await prisma.category.findMany({
      select: {
        id: true,
        name: true,
        _count: { select: { projects: true } },
      },
    })
    return categories.map(({ _count, ...category }) => ({
      ...category,
      projectCount: _count.projects,
    }))
  },
  // Key changed with the return shape so a stale cached entry is never reused
  ['categories-chart-count'],
  { revalidate: CACHE_DURATION.categories, tags: [CACHE_TAGS.categories] },
)

export const getProjectBySlug = (slug: Project['slug']) =>
  unstable_cache(
    async () => {
      const project = await prisma.project.findUnique({
        where: {
          slug: slug,
          published: true,
        },
        include: {
          category: true,
          gallery: true,
          techStack: true,
          roles: true,
        },
      })

      return project
    },
    [`project-by-slug-${slug}`],
    { revalidate: CACHE_DURATION.projects, tags: [CACHE_TAGS.projects] },
  )()

// Published downloads only: the root layout sends these to every visitor, so
// unpublished files (and their links) must never be part of this list.
export const getPublicDownloads = unstable_cache(
  async () => {
    const downloads = await prisma.download.findMany({
      where: { isActive: true },
      orderBy: { createdAt: 'desc' },
    })
    return downloads
  },
  ['public-downloads'],
  { revalidate: CACHE_DURATION.downloads, tags: [CACHE_TAGS.downloads] },
)

export async function getUserById(id: User['id']) {
  const user = await prisma.user.findUnique({
    where: {
      id,
    },
  })
  return user
}
