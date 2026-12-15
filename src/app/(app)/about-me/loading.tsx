import { ContactFormSkeleton } from "@/components/skeletons/contact-form-skeleton";
import { Skeleton } from "@/components/ui/skeleton";

import {
  ABOUT_ME_BANNER_HEIGHT,
  ABOUT_ME_BANNER_WIDTH,
} from "./constants/constants";

// Mirrors the real layout (Main + about-me + @experience + @faqs + contact) so
// nothing jumps when the content replaces it.
export default function Loading() {
  return (
    <div className="pt-48 flex flex-col items-center w-full">
      {/* About me */}
      <section className="flex flex-col items-center w-full px-4">
        <div className="w-full h-[35vh] md:h-auto pb-14">
          <Skeleton
            className="w-full h-full md:h-auto rounded-sm bg-softGrey"
            style={{
              aspectRatio: `${ABOUT_ME_BANNER_WIDTH} / ${ABOUT_ME_BANNER_HEIGHT}`,
            }}
          />
        </div>
        <Skeleton className="rounded-xl w-full max-w-75 h-12 sm:mt-8 mb-16 bg-textAnimation" />
        <div className="w-full max-w-am flex flex-col gap-4">
          {[5, 4].map((lines, p) => (
            <div key={p} className="space-y-3">
              {Array.from({ length: lines }).map((_, i) => (
                <Skeleton
                  key={i}
                  className={`rounded-xl h-4 lg:h-5 bg-softGrey ${i === lines - 1 ? "w-2/3" : "w-full"}`}
                />
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* Experience timeline */}
      <section className="flex flex-col items-center w-full px-4 pt-24">
        <div className="w-full max-w-7xl 930:px-10 pb-20 space-y-16">
          {Array.from({ length: 3 }).map((_, i) => (
            <div key={i} className="flex pt-10 930:pt-24 930:gap-10">
              <div className="flex items-center gap-6 930:w-full 930:max-w-xs self-start">
                <Skeleton className="size-5 930:size-10 rounded-full bg-softGrey shrink-0" />
                <Skeleton className="hidden 930:block h-10 w-40 rounded-xl bg-textAnimation" />
              </div>
              <div className="pl-10 w-full space-y-3">
                <Skeleton className="930:hidden h-5 w-24 rounded-xl bg-textAnimation" />
                <Skeleton className="h-7 w-1/2 rounded-xl bg-textAnimation" />
                <Skeleton className="h-4 w-full rounded-xl bg-softGrey" />
                <Skeleton className="h-4 w-full rounded-xl bg-softGrey" />
                <Skeleton className="h-4 w-3/4 rounded-xl bg-softGrey" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ's */}
      <section className="flex flex-col items-center w-full px-4 pt-24">
        <Skeleton className="rounded-xl w-full max-w-75 h-12 sm:mt-8 mb-16 bg-textAnimation" />
        <div className="pb-8 w-full flex flex-col space-y-1.5 items-center">
          <Skeleton className="rounded-xl w-full max-w-125 h-5 bg-softGrey" />
          <Skeleton className="rounded-xl w-full max-w-112.5 h-5 bg-softGrey" />
        </div>
        <div className="w-full divide-y divide-softGrey">
          {Array.from({ length: 7 }).map((_, i) => (
            <div key={i} className="py-4">
              <Skeleton className="rounded-xl h-5 w-full max-w-130 bg-softGrey" />
            </div>
          ))}
        </div>
      </section>

      <ContactFormSkeleton />
    </div>
  );
}
