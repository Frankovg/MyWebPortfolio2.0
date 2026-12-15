'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

import { X } from '@/icons/lucide'
import { SOCIAL_ICONS } from '@/lib/client-constants'
import { ROUTES } from '@/lib/constants'
import { cn } from '@/lib/utils'

import { Sheet, SheetClose, SheetContent, SheetDescription, SheetTitle } from '../../ui/sheet'

import { MobileMenuDownloads } from './mobile-menu-downloads'

type MobileMenuProps = {
  open: boolean
  close: VoidFunction
}

// Sections that live on the home page and are reached by anchor
const HOME_SECTIONS = new Set(['projects', 'tech-stack'])

function MobileMenu({ open, close }: MobileMenuProps) {
  const pathname = usePathname()

  const handleOpenChange = (isOpen: boolean) => {
    if (!isOpen) close()
  }

  return (
    <Sheet open={open} onOpenChange={handleOpenChange}>
      <SheetContent
        side='right'
        hideCloseButton
        className='flex w-full flex-col gap-0 border-l border-softGrey bg-background p-0 sm:max-w-md'
      >
        <header className='flex items-center justify-between border-b border-softGrey px-6 py-4'>
          <SheetTitle className='text-base font-medium text-whiteText'>Menu</SheetTitle>
          <SheetDescription className='sr-only'>
            Links to every page, the CV download and social profiles
          </SheetDescription>
          <SheetClose
            aria-label='Close menu'
            className='flex size-10 items-center justify-center rounded-full border border-whiteText/40 text-white transition-colors duration-200 hover:border-primary hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary'
          >
            <X aria-hidden='true' className='size-5' />
          </SheetClose>
        </header>

        {/* Links sit top-right (thumb reach for right-handed use); the CV card is pinned to the bottom */}
        <div className='flex flex-1 flex-col overflow-y-auto px-6 pt-6'>
          <nav aria-label='Main'>
            <ul className='flex flex-col items-end space-y-1 text-right'>
              {ROUTES.map((route, index) => {
                const href = HOME_SECTIONS.has(route.path)
                  ? `/home#${route.path}`
                  : `/${route.path}`
                const isCurrent = !HOME_SECTIONS.has(route.path) && pathname === `/${route.path}`

                return (
                  <li
                    key={route.path}
                    className='motion-safe:animate-slide-up motion-safe:opacity-0'
                    style={{ animationDelay: `${80 + index * 50}ms`, animationDuration: '400ms' }}
                  >
                    <Link
                      href={href}
                      onClick={close}
                      aria-current={isCurrent ? 'page' : undefined}
                      className={cn(
                        'group flex items-center rounded-md py-2 text-3xl font-semibold tracking-tight transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary',
                        isCurrent ? 'text-primary' : 'text-whiteText hover:text-white',
                      )}
                    >
                      {route.label}
                      <span
                        aria-hidden='true'
                        className={cn(
                          'h-0.5 bg-primary transition-all duration-200',
                          isCurrent ? 'ml-3 w-5' : 'ml-0 w-0 group-hover:ml-3 group-hover:w-3',
                        )}
                      />
                    </Link>
                  </li>
                )
              })}
            </ul>
          </nav>

          <div className='mt-auto pt-10 pb-6'>
            <MobileMenuDownloads onSelect={close} />
          </div>
        </div>

        <footer className='flex items-center gap-3 border-t border-softGrey px-6 py-4'>
          <ul className='flex items-center gap-2'>
            {SOCIAL_ICONS.map((socialIcon) => (
              <li key={socialIcon.value}>
                <a
                  href={socialIcon.href || '#'}
                  target='_blank'
                  rel='noopener noreferrer'
                  aria-label={socialIcon.name}
                  className='flex size-11 items-center justify-center rounded-full border border-whiteText/40 transition-colors duration-200 hover:border-primary hover:bg-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary'
                >
                  <socialIcon.icon aria-hidden='true' />
                </a>
              </li>
            ))}
          </ul>
          <Link
            href='/contact'
            onClick={close}
            className='ml-auto flex h-11 items-center rounded-sm bg-primary px-5 font-semibold text-darkPrimary transition-opacity duration-200 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white'
          >
            Let&apos;s connect
          </Link>
        </footer>
      </SheetContent>
    </Sheet>
  )
}

export default MobileMenu
