import { TabsList, TabsTrigger } from '@/components/ui/tabs'

import { ProjectTab } from '../types/types'

function ProjectTabsList({ tabs }: { tabs: ProjectTab[] }) {
  return (
    <TabsList className='w-full grid grid-cols-1 md:grid-cols-2 gap-2 bg-background h-auto p-2 rounded-sm'>
      {tabs.map((tab) => (
        <TabsTrigger
          key={tab.value}
          value={tab.value}
          disabled={tab.projects.length === 0}
          className='
            group/tab w-full min-w-0 justify-between md:justify-center gap-2 430:gap-3 px-3 430:px-4 py-3
            rounded-sm text-whiteText hover:text-white data-[state=active]:bg-darkGrey
            data-[state=active]:text-white data-[state=active]:shadow-none
          '
        >
          <span className='min-w-0 truncate text-base 430:text-xl md:text-lg lg:text-2xl font-normal group-data-[state=active]/tab:font-bold transition-colors duration-300 ease-in-out'>
            {tab.label}
          </span>
          <span
            aria-label={`${tab.projects.length} projects`}
            className='
              shrink-0 min-w-7 rounded-full border border-darkPrimary px-2 py-0.5 text-xs tabular-nums
              group-data-[state=active]/tab:border-primary/60 group-data-[state=active]/tab:text-primary
            '
          >
            {tab.projects.length}
          </span>
        </TabsTrigger>
      ))}
    </TabsList>
  )
}

export default ProjectTabsList
