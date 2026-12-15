'use client'

import { useRef, useState } from 'react'

import { TabsContent } from '@/components/ui/tabs'
import { ChevronDown, ChevronLeft, ChevronRight } from '@/icons/lucide'
import { cn } from '@/lib/utils'

import { VISIBLE_PROJECTS_LIMIT } from '../constants/constants'
import { useRailScroll } from '../hooks/use-rail-scroll'
import { ProjectTab } from '../types/types'

import ProjectCard from './project-card'

type ProjectContentProps = {
  tab: ProjectTab
}

const arrowButtonClass = `
  grid place-items-center size-10 rounded-full border border-darkPrimary text-whiteText
  transition-colors duration-200 hover:border-primary hover:text-primary
  focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary
  disabled:opacity-30 disabled:pointer-events-none
`

function ProjectContent({ tab }: ProjectContentProps) {
  const total = tab.projects.length
  // Desktop: more than the limit turns the grid into a 2-row horizontal rail.
  const isRail = total > VISIBLE_PROJECTS_LIMIT
  const hiddenOnMobile = total - VISIBLE_PROJECTS_LIMIT

  const contentRef = useRef<HTMLDivElement>(null)
  // Callback ref: Radix only mounts the active tab content, so a plain ref
  // would still be null when the hook effects first run.
  const [rail, setRail] = useState<HTMLDivElement | null>(null)
  const [expanded, setExpanded] = useState(false)
  const { canPrev, canNext, progress, visibleRatio, scrollPage } = useRailScroll(rail, isRail)

  const listId = `projects-${tab.value}`
  const hasInteracted = progress > 0

  const toggleExpanded = () => {
    // When collapsing, bring the user back to the top of the list instead of
    // leaving them far below in the next section.
    if (expanded) contentRef.current?.scrollIntoView({ block: 'start', behavior: 'smooth' })
    setExpanded((value) => !value)
  }

  return (
    <TabsContent
      ref={contentRef}
      value={tab.value}
      className='m-0 w-full scroll-mt-24 motion-safe:animate-tab-in'
    >
      {isRail && (
        <div className='hidden md:flex items-center justify-end gap-4 pb-4'>
          <span
            className={cn(
              'text-xs text-whiteText/70 transition-opacity duration-500',
              hasInteracted && 'opacity-0',
            )}
            aria-hidden='true'
          >
            {total} projects · scroll to explore
          </span>
          <button
            type='button'
            className={arrowButtonClass}
            onClick={() => scrollPage(-1)}
            disabled={!canPrev}
            aria-controls={listId}
            aria-label='Previous projects'
          >
            <ChevronLeft className='size-5' aria-hidden='true' />
          </button>
          <button
            type='button'
            className={arrowButtonClass}
            onClick={() => scrollPage(1)}
            disabled={!canNext}
            aria-controls={listId}
            aria-label='Next projects'
          >
            <ChevronRight className='size-5' aria-hidden='true' />
          </button>
        </div>
      )}

      <div className='relative'>
        <div
          ref={setRail}
          id={listId}
          role='region'
          aria-label={`${tab.label} projects`}
          className={cn(
            'grid grid-cols-1 gap-4',
            isRail
              ? `
                md:grid-cols-none md:grid-rows-2 md:grid-flow-col
                md:auto-cols-[calc((100%-1rem-3rem)/2)] xl:auto-cols-[calc((100%-2rem-4rem)/3)]
                md:overflow-x-auto md:overscroll-x-contain md:snap-x md:snap-mandatory scrollbar-none
              `
              : 'md:grid-cols-2 xl:grid-cols-3',
          )}
        >
          {tab.projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              showCategoryBadge={tab.showCategoryBadge}
              className={cn(
                isRail && 'md:snap-start',
                !expanded && index >= VISIBLE_PROJECTS_LIMIT && 'max-md:hidden',
              )}
            />
          ))}
        </div>

        {isRail && (
          <>
            {/* Edge fades hint that there is more content on that side. */}
            <div
              aria-hidden='true'
              className={cn(
                'pointer-events-none absolute inset-y-0 left-0 hidden md:block w-16',
                'bg-linear-to-r from-background to-transparent transition-opacity duration-300',
                canPrev ? 'opacity-100' : 'opacity-0',
              )}
            />
            <div
              aria-hidden='true'
              className={cn(
                'pointer-events-none absolute inset-y-0 right-0 hidden md:block w-24',
                'bg-linear-to-l from-background to-transparent transition-opacity duration-300',
                canNext ? 'opacity-100' : 'opacity-0',
              )}
            />
          </>
        )}
      </div>

      {isRail && (
        // Decorative replacement for the hidden scrollbar.
        <div
          aria-hidden='true'
          className='hidden md:block mt-6 mx-auto h-1 w-40 rounded-full bg-darkGrey'
        >
          <div
            className='h-full rounded-full bg-primary/70 transition-[margin] duration-150 ease-out'
            style={{
              width: `${visibleRatio * 100}%`,
              marginLeft: `${progress * (1 - visibleRatio) * 100}%`,
            }}
          />
        </div>
      )}

      {hiddenOnMobile > 0 && (
        <button
          type='button'
          onClick={toggleExpanded}
          aria-expanded={expanded}
          aria-controls={listId}
          className='
            md:hidden mt-6 w-full flex items-center justify-center gap-2 rounded-sm py-3
            border border-darkPrimary text-whiteText transition-colors duration-200
            hover:border-primary hover:text-primary
          '
        >
          {expanded ? 'Show fewer projects' : `Show all ${total} projects`}
          <ChevronDown
            aria-hidden='true'
            className={cn('size-4 transition-transform duration-300', expanded && 'rotate-180')}
          />
        </button>
      )}
    </TabsContent>
  )
}

export default ProjectContent
