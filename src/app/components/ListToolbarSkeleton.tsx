import { Skeleton } from '@/app/components/ui/skeleton';

export default function ListToolbarSkeleton() {
  return (
    <div className='flex items-center gap-3' aria-hidden>
      <Skeleton className='h-10 w-36 max-lg:hidden' />
      <Skeleton className='h-10 w-10 max-lg:hidden' />
      <Skeleton className='h-10 w-10 max-md:hidden' />
      <Skeleton className='h-10 w-10 max-md:hidden' />
    </div>
  );
}
