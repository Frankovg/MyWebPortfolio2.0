// Max cards shown in the default (non-scrolling) grid and in the collapsed mobile list.
export const VISIBLE_PROJECTS_LIMIT = 6

// The home page groups the three DB categories into two tabs.
// DB categories stay untouched: only the presentation layer changes here.
export const PROJECT_TABS = [
  {
    value: 'software-development',
    label: 'Software Development',
    categories: ['web-development'],
    showCategoryBadge: false,
  },
  {
    value: 'design-engineering',
    label: 'UX/UI · Design · Engineering',
    categories: ['graphic-design', 'industrial-design'],
    showCategoryBadge: true,
  },
] as const

export const DEFAULT_PROJECT_TAB = PROJECT_TABS[0].value
