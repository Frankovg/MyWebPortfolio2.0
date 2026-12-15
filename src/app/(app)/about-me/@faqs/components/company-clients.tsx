import AboutIcon from '@/components/about-icon'
import { HoverCard, HoverCardContent, HoverCardTrigger } from '@/components/ui/hover-card'

import { COMPANY_CLIENTS } from '../constants/constants'

function CompanyClients() {
  return (
    <div className='w-full grid grid-cols-[repeat(auto-fill,minmax(100px,1fr))] md:grid-cols-[repeat(auto-fill,minmax(150px,1fr))] p-4'>
      {COMPANY_CLIENTS.map((brand) => (
        <HoverCard key={brand.value} openDelay={200} closeDelay={150}>
          <HoverCardTrigger asChild className='group'>
            <div className='flex justify-start sm:justify-center h-auto cursor-default p-2.5'>
              <AboutIcon
                name={brand.icon}
                className='object-contain transition-all duration-200 ease-in-out group-hover:scale-105'
              />
            </div>
          </HoverCardTrigger>
          <HoverCardContent className='w-80 bg-background' sideOffset={10}>
            <div className='flex flex-col items-start justify-between space-x-4 space-y-1'>
              <a
                href={brand.link}
                target='_blank'
                className='text-sm font-semibold text-primary hover:underline'
              >
                @{brand.value}
              </a>
              <p className='text-sm'>{brand.description}</p>
            </div>
          </HoverCardContent>
        </HoverCard>
      ))}
    </div>
  )
}

export default CompanyClients
