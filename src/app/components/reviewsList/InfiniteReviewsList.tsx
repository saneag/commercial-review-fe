import { useCallback, useEffect, useRef, useState } from 'react';

import { MessageSquare } from 'lucide-react';
import { useParams } from 'next/navigation';

import PersonalReviewCard from '@/app/components/reviewsList/personalReviewCard/PersonalReviewCard';
import ReviewsPageChunk, {
  ReviewsChunkStatus,
} from '@/app/components/reviewsList/ReviewsPageChunk';
import { Card } from '@/app/components/ui/card';
import { Skeleton } from '@/app/components/ui/skeleton';
import { resetReviewFilters } from '@/app/redux/features/slices/reviewsFilterSlice';
import { useAppDispatch } from '@/app/redux/store';

const PAGE_SIZE = 10;
const LOAD_MORE_MARGIN = '600px';

function ReviewSkeleton() {
  return (
    <Card className='space-y-3 p-4'>
      <div className='flex items-center gap-3'>
        <Skeleton className='size-10 rounded-full' />
        <Skeleton className='h-4 w-40' />
      </div>
      <Skeleton className='h-4 w-full' />
      <Skeleton className='h-4 w-2/3' />
    </Card>
  );
}

export default function InfiniteReviewsList() {
  const dispatch = useAppDispatch();
  const { businessId } = useParams();
  const id = Number(businessId);

  const [pageCount, setPageCount] = useState(1);
  const [statuses, setStatuses] = useState<Record<number, ReviewsChunkStatus>>(
    {}
  );
  const [isNearEnd, setIsNearEnd] = useState(false);
  const sentinelRef = useRef<HTMLDivElement>(null);

  const handleStatusChange = useCallback(
    (pageNumber: number, status: ReviewsChunkStatus) =>
      setStatuses((prev) => {
        const current = prev[pageNumber];
        if (
          current?.isLoaded === status.isLoaded &&
          current.hasNext === status.hasNext &&
          current.totalCount === status.totalCount
        ) {
          return prev;
        }

        return { ...prev, [pageNumber]: status };
      }),
    []
  );

  useEffect(() => {
    setPageCount(1);
    setStatuses({});
  }, [id]);

  useEffect(() => {
    return () => {
      dispatch(resetReviewFilters());
    };
  }, [dispatch]);

  useEffect(() => {
    const sentinel = sentinelRef.current;
    if (!sentinel) return;

    const observer = new IntersectionObserver(
      ([entry]) => setIsNearEnd(entry.isIntersecting),
      { rootMargin: `0px 0px ${LOAD_MORE_MARGIN} 0px` }
    );
    observer.observe(sentinel);

    return () => observer.disconnect();
  }, []);

  const lastChunk = statuses[pageCount];
  const isLoadingMore = !lastChunk?.isLoaded;
  const canLoadMore = Boolean(lastChunk?.isLoaded && lastChunk.hasNext);

  useEffect(() => {
    if (isNearEnd && canLoadMore) setPageCount((count) => count + 1);
  }, [isNearEnd, canLoadMore, pageCount]);

  const isEmpty = statuses[1]?.isLoaded && statuses[1].totalCount === 0;

  return (
    <div className='w-full space-y-4'>
      <PersonalReviewCard />

      <div className='mb-2 px-2 pt-6'>
        <p className='text-2xl'>Reviews</p>
      </div>
      <div className='flex w-full flex-col gap-4'>
        {Array.from({ length: pageCount }, (_, index) => (
          <ReviewsPageChunk
            key={`${id}-${index + 1}`}
            businessId={id}
            pageNumber={index + 1}
            pageSize={PAGE_SIZE}
            onStatusChange={handleStatusChange}
          />
        ))}
        {isLoadingMore && (
          <>
            <ReviewSkeleton />
            {pageCount === 1 && <ReviewSkeleton />}
          </>
        )}
      </div>
      {isEmpty && (
        <div className='flex flex-col items-center gap-2 rounded-xl bg-gray-100 py-16 text-gray-500'>
          <MessageSquare size={40} />
          <p>No reviews yet</p>
        </div>
      )}
      <div ref={sentinelRef} aria-hidden className='h-px' />
    </div>
  );
}
