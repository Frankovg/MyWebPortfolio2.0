import { SectionTitleSkeleton } from "@/components/skeletons/admin-sections-wrapper-skeleton";
import { BreadcrumbsSkeleton } from "@/components/skeletons/breadcrumbs-skeleton";
import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <>
      <BreadcrumbsSkeleton />
      <section className="w-full max-w-screen px-5 xl:px-20 py-10 space-y-6 overflow-hidden">
        <SectionTitleSkeleton />
        <div className='grid grid-cols-1 gap-4 1170:grid-cols-3'>
          <Skeleton className='rounded-md w-full h-32 bg-textAnimation' />
          <Skeleton className='rounded-md w-full h-32 bg-textAnimation' />
          <Skeleton className='rounded-md w-full h-32 bg-textAnimation' />
          <Skeleton className='rounded-md w-full h-90 bg-textAnimation 1170:col-span-2' />
          <Skeleton className='rounded-md w-full h-90 bg-textAnimation' />
        </div>
      </section>
    </>
  );
}
