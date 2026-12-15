import BannerContainer from "@/components/banner-container";
import ImageWithFallback from "@/components/primitives/image-with-fallback";
import { FALLBACK_IMG } from "@/lib/constants";

function ProjectBanner({ image }: { image: string }) {
  return (
    <BannerContainer className="max-600:hidden">
      {/* Fixed banner ratio (1920x498) so the space is reserved before the image loads */}
      <div className="relative w-full h-full md:h-auto md:aspect-1920/498">
        <ImageWithFallback
          className="object-cover"
          src={image}
          fallbackSrc={FALLBACK_IMG}
          alt="Project banner"
          fill
          // Section has px-4 inside a max 1320px container
          sizes="(min-width: 1320px) 1288px, 100vw"
          quality={50}
          preload
        />
      </div>
    </BannerContainer>
  );
}

export default ProjectBanner;
