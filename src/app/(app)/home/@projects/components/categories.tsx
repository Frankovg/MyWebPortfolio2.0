import { Tabs } from '@/components/ui/tabs'

import { DEFAULT_PROJECT_TAB } from '../constants/constants'
import { CategoriesProps } from '../types/types'

import ProjectContent from './project-content'
import ProjectTabsList from './project-tabs-list'

function Categories({ tabs }: CategoriesProps) {
  // Fall back to the first tab with projects if the default one is empty.
  const defaultTab =
    tabs.find((tab) => tab.value === DEFAULT_PROJECT_TAB && tab.projects.length > 0)?.value ??
    tabs.find((tab) => tab.projects.length > 0)?.value ??
    DEFAULT_PROJECT_TAB

  return (
    <Tabs defaultValue={defaultTab} className='flex flex-col w-full items-center gap-6'>
      <ProjectTabsList tabs={tabs} />

      {tabs.map((tab) => (
        <ProjectContent key={tab.value} tab={tab} />
      ))}
    </Tabs>
  )
}

export default Categories
