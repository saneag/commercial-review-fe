import { Card, CardContent, CardHeader } from '@/app/components/ui/card';
import { Skeleton } from '@/app/components/ui/skeleton';

export default function FiltersCardSkeleton() {
  return (
    <>
      <div className='sticky top-5 flex w-full justify-center max-lg:hidden'>
        <Card className='w-full max-w-[350px] shadow-md' aria-hidden>
          <CardHeader>
            <Skeleton className='h-5 w-16' />
          </CardHeader>
          <CardContent className='space-y-3'>
            <Skeleton className='h-10 w-full' />
            <Skeleton className='h-12 w-full rounded-xl' />
            <Skeleton className='h-12 w-full rounded-xl' />
            <Skeleton className='h-44 w-full rounded-xl' />
          </CardContent>
        </Card>
      </div>
      <Skeleton className='h-10 w-full lg:hidden' aria-hidden />
    </>
  );
}
