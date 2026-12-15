import Link from 'next/link'

import ImageWithFallback from '@/components/primitives/image-with-fallback'
import { FALLBACK_IMG } from '@/lib/constants'
import { cn } from '@/lib/utils'

import { ProjectCardProps } from '../types/types'

import { ProjectCardMedia } from './project-card-media'

function ProjectCard({ project, showCategoryBadge = false, className }: ProjectCardProps) {
  const techStackString = project.techStack.map((tech) => tech.name).join(', ')
  return (
    <Link
      href={`/project/${project.slug}`}
      className={cn(
        `group w-full h-full flex flex-col justify-between overflow-hidden p-2 rounded-sm shadow-background
        border border-solid border-darkPrimary transition-all duration-300 ease-in-out
        hover:bg-background hover:scale-[1.005] hover:shadow-lg`,
        className,
      )}
    >
      <div className='relative w-full min-h-62.5'>
        {showCategoryBadge && (
          <span className='absolute top-2 left-2 z-10 rounded-sm bg-background/85 px-2 py-1 text-xs text-primary backdrop-blur-sm'>
            {project.categoryName}
          </span>
        )}
        <ProjectCardMedia
          website={project.websiteUrl}
          repository={project.repository}
          video={project.videoUrl}
        />
        <ImageWithFallback
          className='size-full object-cover'
          src={project.image}
          fallbackSrc={FALLBACK_IMG}
          alt={project.title}
          width={0}
          height={0}
          cropAspectRatio='16:9'
          // The box is 250px tall, so a 16:9 crop covering it is never narrower than 444px.
          sizes='(min-width: 1320px) 444px, (min-width: 1280px) 35vw, (min-width: 900px) 50vw, (min-width: 768px) 444px, (min-width: 444px) 100vw, 444px'
          quality={50}
        />
      </div>
      <div className='w-full h-full px-6 py-4'>
        <h2 className='font-bold text-xl mb-2'>{project.title}</h2>
        <p className='opacity-50 text-base group-hover:opacity-100 transition-opacity duration-300 ease-in-out'>
          {project.shortDescription}
        </p>
      </div>
      <div className='w-90/100 mx-auto border-t border-solid border-darkPrimary text-center pt-2.5 pb-1'>
        <p className='text-xs text-primary/80'>{techStackString}</p>
      </div>
    </Link>
  )
}

export default ProjectCard
