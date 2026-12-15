import type { Project, Tech } from '@/generated/prisma/client'

// Only the fields a project card renders: these objects are serialized into the
// page payload for every published project, so heavy fields (description, video
// texts, credits) stay on the server.
export type ProjectTabItem = Pick<
  Project,
  'id' | 'slug' | 'title' | 'shortDescription' | 'image' | 'websiteUrl' | 'repository' | 'videoUrl'
> & {
  categoryName: string
  techStack: Pick<Tech, 'name'>[]
}

export type ProjectTab = {
  value: string
  label: string
  showCategoryBadge: boolean
  projects: ProjectTabItem[]
}

export type CategoriesProps = {
  tabs: ProjectTab[]
}

export type ProjectCardProps = {
  project: ProjectTabItem
  showCategoryBadge?: boolean
  className?: string
}
