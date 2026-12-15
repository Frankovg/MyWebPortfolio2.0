import { IProjectWithTechStack } from '@/lib/types'

export type ProjectTabItem = IProjectWithTechStack & {
  categoryName: string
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
