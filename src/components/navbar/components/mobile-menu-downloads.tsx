'use client'

import { useMemo } from 'react'

import ImageWithFallback from '@/components/primitives/image-with-fallback'
import { Skeleton } from '@/components/ui/skeleton'
import { FileDown } from '@/icons/lucide'
import { FALLBACK_IMG } from '@/lib/client-constants'
import { LANGUAGE_DICTIONARY } from '@/lib/constants'
import { useDownloadsStore } from '@/stores/use-downloads-store'

type MobileMenuDownloadsProps = {
  onSelect?: VoidFunction
}

function getLanguageLabel(language: string) {
  return LANGUAGE_DICTIONARY[language as keyof typeof LANGUAGE_DICTIONARY] ?? language.toUpperCase()
}

export function MobileMenuDownloads({ onSelect }: MobileMenuDownloadsProps) {
  const downloads = useDownloadsStore((state) => state.downloads)
  const isHydrated = useDownloadsStore((state) => state.isHydrated)

  // Show every active file, English first, so each language version is reachable from the menu
  const activeDownloads = useMemo(
    () =>
      downloads
        .filter((file) => file.isActive)
        .sort((a, b) => {
          if (a.language === b.language) return a.name.localeCompare(b.name)
          return a.language === 'en'
            ? -1
            : b.language === 'en'
              ? 1
              : a.language.localeCompare(b.language)
        }),
    [downloads],
  )

  return (
    <section
      aria-labelledby='mobile-menu-cv-title'
      className='rounded-lg border border-primary/30 bg-darkPrimary p-4'
    >
      <div className='mb-3 flex items-center gap-3'>
        <span className='flex size-10 shrink-0 items-center justify-center rounded-full bg-primary text-darkPrimary'>
          <FileDown aria-hidden='true' className='size-5' />
        </span>
        <div>
          <h2 id='mobile-menu-cv-title' className='text-lg font-semibold leading-tight text-white'>
            Download my CV
          </h2>
          <p className='text-sm text-whiteText'>Free to download, no sign-up needed</p>
        </div>
      </div>

      {!isHydrated ? (
        <div className='space-y-2' aria-hidden='true'>
          <Skeleton className='h-16 w-full rounded-md bg-textAnimation' />
          <Skeleton className='h-16 w-full rounded-md bg-textAnimation' />
        </div>
      ) : activeDownloads.length === 0 ? (
        <p className='text-sm text-whiteText'>
          The CV isn&apos;t available right now. Ask for it through the contact form.
        </p>
      ) : (
        <ul className='space-y-2'>
          {activeDownloads.map((download) => {
            const language = getLanguageLabel(download.language)
            const format = download.format?.toUpperCase()
            const meta = [language, format].filter(Boolean).join(', ')

            return (
              <li key={download.id}>
                <a
                  href={download.fileHref || '#'}
                  target='_blank'
                  rel='noopener noreferrer'
                  onClick={onSelect}
                  aria-label={`Download ${download.name} (${meta})`}
                  className='group flex items-center gap-3 rounded-md bg-background/60 p-2 pr-3 transition-colors duration-200 hover:bg-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary'
                >
                  <ImageWithFallback
                    src={download.imageUrl}
                    fallbackSrc={FALLBACK_IMG}
                    alt=''
                    width={72}
                    height={48}
                    className='h-12 w-18 shrink-0 rounded-sm object-cover'
                  />
                  <span className='min-w-0 flex-1'>
                    <span className='block truncate font-medium text-white'>{download.name}</span>
                    <span className='block text-sm text-whiteText'>{meta}</span>
                  </span>
                  <span className='flex size-9 shrink-0 items-center justify-center rounded-full border border-primary/50 text-primary transition-colors duration-200 group-hover:bg-primary group-hover:text-darkPrimary'>
                    <FileDown aria-hidden='true' className='size-4' />
                  </span>
                </a>
              </li>
            )
          })}
        </ul>
      )}
    </section>
  )
}
