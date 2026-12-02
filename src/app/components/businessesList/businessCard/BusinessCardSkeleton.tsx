import { Card, CardFooter, CardHeader } from '@/app/components/ui/card';
import { Skeleton } from '@/app/components/ui/skeleton';

export default function BusinessCardSkeleton() {
  return (
    <Card aria-hidden>
      <CardHeader className='flex flex-row gap-3'>
        <Skeleton className='h-16 w-16 shrink-0 rounded-full' />
        <div className='flex flex-1 flex-col gap-2'>
          <Skeleton className='h-8 w-2/5' />
          <Skeleton className='h-4 w-3/5' />
        </div>
        <Skeleton className='h-4 w-24' />
      </CardHeader>
      <CardFooter className='justify-between'>
        <Skeleton className='h-5 w-20 rounded-full' />
        <Skeleton className='h-5 w-32' />
      </CardFooter>
    </Card>
  );
}
