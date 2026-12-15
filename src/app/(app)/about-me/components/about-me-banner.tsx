'use client'

import Image from 'next/image';
import { useState } from 'react';

import BannerContainer from '@/components/banner-container';
import { Skeleton } from '@/components/ui/skeleton';

import {
  ABOUT_ME,
  ABOUT_ME_BANNER,
  ABOUT_ME_BANNER_HEIGHT,
  ABOUT_ME_BANNER_WIDTH,
} from '../constants/constants';

function AboutMeBanner() {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <BannerContainer>
      <div className='relative w-full h-full md:h-auto'>
        {/* Sits behind the image while it downloads; removed once it has loaded */}
        {!isLoaded && (
          <Skeleton
            aria-hidden
            className='absolute inset-0 rounded-sm bg-softGrey'
          />
        )}
        <Image
          src={ABOUT_ME_BANNER}
          alt={ABOUT_ME['alt']}
          // Real intrinsic size so the browser reserves the space (no layout shift)
          width={ABOUT_ME_BANNER_WIDTH}
          height={ABOUT_ME_BANNER_HEIGHT}
          // Section has px-4 inside a max 1320px container
          sizes='(min-width: 1320px) 1288px, 100vw'
          quality={50}
          preload
          onLoad={() => setIsLoaded(true)}
          className='relative object-cover w-full h-full md:h-auto opacity-70'
        />
      </div>
    </BannerContainer>
  );
}

export default AboutMeBanner;
