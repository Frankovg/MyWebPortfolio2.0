import H3 from '@/components/primitives/h3'
import H4 from '@/components/primitives/h4'
import Section from '@/components/section'
import { getCategories } from '@/lib/server-utils-public'

import Categories from './components/categories'
import { PROJECT_TABS } from './constants/constants'
import { ProjectTab } from './types/types'

async function Projects() {
  const categories = await getCategories()

  if (!categories) throw new Error('Error fetching categories.')

  // Merge DB categories into the home tabs, newest project first.
  const tabs: ProjectTab[] = PROJECT_TABS.map(({ categories: values, ...tab }) => ({
    ...tab,
    projects: categories
      .filter((category) => (values as readonly string[]).includes(category.value))
      .flatMap((category) =>
        category.projects.map((project) => ({ ...project, categoryName: category.name })),
      )
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()),
  }))

  return (
    <Section id='projects' className='pt-24'>
      <H4>Projects</H4>
      <H3 className='max-w-600 pt-0'>
        Software I design, build and ship as a Full-Stack Developer, shaped by a background in UX/UI
        and industrial design engineering.
      </H3>
      <Categories tabs={tabs} />
    </Section>
  )
}

export default Projects
