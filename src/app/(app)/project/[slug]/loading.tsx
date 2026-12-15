import { ProjectCarouselSkeleton } from "@/components/skeletons/project-carousel-skeleton";
import { TechCardSkeleton } from "@/components/skeletons/tech-card-skeleton";
import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <div className="flex flex-col items-center w-full px-4">
      <section className="w-full h-[35vh] md:h-auto pb-14 max-600:hidden">
        <Skeleton className="rounded-xl w-full h-full md:h-auto md:aspect-1920/498 bg-softGrey" />
      </section>

      <>
        <Skeleton className="mx-auto rounded-xl w-full max-w-125 h-12 mt-8 600:mt-24 mb-16 bg-textAnimation" />
        <section className="w-full grid grid-cols-12 grid-flow-row gap-0 mb-12">
          <ProjectCarouselSkeleton />
          <div className="1100:col-start-8 1100:col-span-5 1100:ml-8 col-span-12 600:max-1100:mt-24 space-y-6">
            <div className="flex flex-col space-y-1.5 px-6 pb-6 pt-0 max-600:px-0">
              {Array.from({ length: 2 }).map((_, index) => (
                <Skeleton
                  key={index}
                  className="rounded-xl w-full max-w-50 h-4 bg-softGrey"
                />
              ))}
            </div>
            <div className="600:p-6 600:pt-0 max-600:px-0 space-y-6">
              {Array.from({ length: 4 }).map((_, index) => (
                <div key={index} className="max-w-125 space-y-2">
                  <Skeleton className="rounded-xl w-full h-4 bg-softGrey" />
                  <Skeleton className="rounded-xl w-full h-4 bg-softGrey" />
                  <Skeleton className="rounded-xl w-2/3 h-4 bg-softGrey" />
                </div>
              ))}
            </div>
            <div className="flex items-center p-6 pt-0 gap-4 max-600:px-0">
              <Skeleton className="rounded-xl w-full max-w-40 h-12 mx-1 bg-textAnimation" />
              <Skeleton className="rounded-xl w-full max-w-40 h-12 mx-1 bg-textAnimation" />
            </div>
          </div>
          <div className="600:hidden 1100:col-span-7 col-span-12 mt-24">
            <div className="w-full h-auto flex flex-col gap-12">
              {Array.from({ length: 4 }).map((_, index) => (
                <div key={index} className="flex flex-col items-start gap-2">
                  <Skeleton className="rounded-lg w-full h-[51.12vw] bg-softGrey" />
                  <Skeleton className="rounded-xl w-full h-4 bg-softGrey" />
                  <Skeleton className="rounded-xl w-full h-4 bg-softGrey" />
                  <Skeleton className="rounded-xl w-2/3 h-4 bg-softGrey" />
                </div>
              ))}
            </div>
          </div>
        </section>
      </>
      <section className="600:my-16 w-full">
        <div className="w-full flex flex-col 930:flex-row items-top p-0">
          <div className="w-full 930:w-1/2 ">
            <div className="flex flex-col space-y-1.5 max-600:mx-0 m-6">
              <Skeleton className="rounded-xl w-50 h-4 bg-textAnimation" />
              <Skeleton className="rounded-xl w-62.5 h-2.5 bg-softGrey" />
            </div>
            <div className="600:p-6 600:pt-0 min-h-50 w-full space-y-3">
              <div className="flex items-center w-full gap-4">
                <Skeleton className="rounded-xl min-w-20 h-2 bg-softGrey" />
                <Skeleton className="rounded-md w-full h-11 bg-textAnimation" />
              </div>
              <div className="flex items-center w-full gap-4">
                <Skeleton className="rounded-xl min-w-20 h-2 bg-softGrey" />
                <Skeleton className="rounded-md w-[70%] h-11 bg-textAnimation" />
              </div>
              <div className="flex items-center w-full gap-4">
                <Skeleton className="rounded-xl min-w-20 h-2 bg-softGrey" />
                <Skeleton className="rounded-md w-full h-11 bg-textAnimation" />
              </div>
              <div className="flex items-center w-full gap-4">
                <Skeleton className="rounded-xl min-w-20 h-2 bg-softGrey" />
                <Skeleton className="rounded-md w-[55%] h-11 bg-textAnimation" />
              </div>
              <div className="flex items-center w-full gap-4">
                <Skeleton className="rounded-xl min-w-20 h-2 bg-softGrey" />
                <Skeleton className="rounded-md w-[70%] h-11 bg-textAnimation" />
              </div>
            </div>
          </div>
          <div className="w-full 930:w-1/2">
            <div className="flex flex-col space-y-1.5 max-600:mx-0 m-6">
              <Skeleton className="rounded-xl w-50 h-4 bg-textAnimation" />
              <Skeleton className="rounded-xl w-62.5 h-2.5 bg-softGrey" />
            </div>
            <div className="grid grid-cols-3 gap-8">
              {Array.from({ length: 6 }).map((_, index) => (
                <TechCardSkeleton key={index} />
              ))}
            </div>
          </div>
        </div>
      </section>
      <>
        <div className="mt-32 w-full flex flex-col 800:flex-row justify-between items-center gap-8 1100:gap-12">
          <Skeleton className="800:mr-auto rounded-lg p-2 w-full 800:max-w-1/2 h-58.5 800:h-46 930:h-59.25 1100:h-[14.62vw] flex items-center bg-softGrey" />
          <Skeleton className="800:ml-auto rounded-lg p-2 w-full 800:max-w-1/2 h-58.5 800:h-46 930:h-59.25 1100:h-[14.62vw] flex items-center bg-softGrey" />
        </div>
        <div className="mt-16 mb-32 w-full flex flex-col 800:flex-row justify-between items-center gap-8 1100:gap-12">
          {Array.from({ length: 2 }).map((_, index) => (
            <Skeleton
              key={index}
              className="rounded-lg p-2 800:max-w-1/2 w-full h-20.5 flex items-center bg-softGrey"
            />
          ))}
        </div>
      </>
    </div>
  );
}
