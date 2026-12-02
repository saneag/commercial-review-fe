import { useEffect } from 'react';

import ReviewCard from '@/app/components/reviewsList/reviewCard/ReviewCard';
import { useGetReviewsByBusinessIdQuery } from '@/app/redux/features/reviewApi/reviewApi';
import { useAppSelector } from '@/app/redux/store';
import { showToastError } from '@/app/utils/showToastMessage';

export interface ReviewsChunkStatus {
  isLoaded: boolean;
  hasNext: boolean;
  totalCount: number;
}

interface ReviewsPageChunkProps {
  businessId: number;
  pageNumber: number;
  pageSize: number;
  onStatusChange: (pageNumber: number, status: ReviewsChunkStatus) => void;
}

// Each chunk is its own query, so cache invalidation refreshes every loaded page.
export default function ReviewsPageChunk({
  businessId,
  pageNumber,
  pageSize,
  onStatusChange,
}: ReviewsPageChunkProps) {
  const user = useAppSelector((state) => state.user.user);
  const filter = useAppSelector((state) => state.reviewsFilter);

  const { data, isSuccess, isError } = useGetReviewsByBusinessIdQuery({
    businessId,
    params: {
      pageNumber,
      pageSize,
      grades: filter.rating,
      search: filter.search,
      sortBy: filter.sort.sortBy,
      sortDirection: filter.sort.sortDirection,
    },
  });

  useEffect(() => {
    if (isSuccess) {
      onStatusChange(pageNumber, {
        isLoaded: true,
        hasNext: data.hasNext,
        totalCount: data.totalCount,
      });
    }
  }, [data, isSuccess, onStatusChange, pageNumber]);

  useEffect(() => {
    if (isError) showToastError('Error fetching reviews');
  }, [isError]);

  if (!isSuccess) return null;

  return (
    <>
      {data.items.map(
        (review) =>
          review.authorId !== user?.id && (
            <ReviewCard key={review.authorId} review={review} />
          )
      )}
    </>
  );
}
