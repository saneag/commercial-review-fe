import { useEffect, useState } from 'react';

import { MessageSquare } from 'lucide-react';
import { useParams } from 'next/navigation';

import ListToolbarSkeleton from '@/app/components/ListToolbarSkeleton';
import ListTypeChangeButtons from '@/app/components/ListTypeChangeButtons';
import ListPagination from '@/app/components/pagination/ListPagination';
import PersonalReviewCard from '@/app/components/reviewsList/personalReviewCard/PersonalReviewCard';
import ReviewCard from '@/app/components/reviewsList/reviewCard/ReviewCard';
import ShowAllReviewsLink from '@/app/components/reviewsList/ShowAllReviewsLink';
import SortDropdown from '@/app/components/SortDropdown';
import { reviewSortOptions } from '@/app/constants/sortDropdownOptions';
import { useGetReviewsByBusinessIdQuery } from '@/app/redux/features/reviewApi/reviewApi';
import {
  resetReviewFilters,
  setReviewSortFilter,
} from '@/app/redux/features/slices/reviewsFilterSlice';
import { useAppDispatch, useAppSelector } from '@/app/redux/store';
import { ListType } from '@/app/types/ListType';
import { showToastError } from '@/app/utils/showToastMessage';

interface ReviewsListProps {
  showListTypeChangeButtons?: boolean;
  showAllReviewsLink?: boolean;
  skip?: boolean;
}

export default function ReviewsList({
  showListTypeChangeButtons = false,
  showAllReviewsLink = false,
  skip = false,
}: ReviewsListProps) {
  const dispatch = useAppDispatch();
  const { businessId } = useParams();
  const user = useAppSelector((state) => state.user);

  const [listType, setListType] = useState<ListType>(ListType.List);

  const page = useAppSelector((state) => state.pagination);

  const filter = useAppSelector((state) => state.reviewsFilter);

  const {
    data: reviews,
    isError,
    isSuccess,
    isLoading,
  } = useGetReviewsByBusinessIdQuery(
    {
      businessId: Number(businessId),
      params: {
        pageNumber: page.pageIndex,
        pageSize: page.pageSize,
        grades: filter.rating,
        search: filter.search,
        sortBy: filter.sort.sortBy,
        sortDirection: filter.sort.sortDirection,
      },
    },
    { refetchOnMountOrArgChange: true, skip }
  );

  useEffect(() => {
    return () => {
      dispatch(resetReviewFilters());
    };
  }, [dispatch]);

  if (isError) {
    showToastError('Error fetching reviews');
  }

  return (
    <div className='w-full space-y-4'>
      <PersonalReviewCard />

      <div
        className={`mb-2 flex justify-between gap-2 px-2 pt-6 ${reviews && reviews.totalCount === 0 && 'flex-col'}`}
      >
        {showAllReviewsLink && <p className='text-2xl'>Reviews</p>}
        {showAllReviewsLink && <ShowAllReviewsLink />}
        {showListTypeChangeButtons && (
          <div className='flex w-full flex-wrap-reverse justify-between gap-3 max-sm:justify-center'>
            {isLoading || skip ? (
              <ListToolbarSkeleton />
            ) : (
              <>
                <div className='max-lg:hidden'>
                  <SortDropdown
                    sortBy={filter.sort.sortBy}
                    sortDirection={filter.sort.sortDirection}
                    sortOptions={reviewSortOptions}
                    setSortFilter={setReviewSortFilter}
                  />
                </div>
                <ListTypeChangeButtons
                  listType={listType}
                  setListType={setListType}
                />
              </>
            )}
          </div>
        )}
      </div>
      <div
        className={`gap-4 ${listType === ListType.List ? 'flex w-full flex-col' : 'grid grid-cols-2 max-md:grid-cols-1'}`}
      >
        {isSuccess &&
          reviews.items.map(
            (review, index) =>
              review.authorId !== user.user?.id && (
                <ReviewCard key={index} review={review} />
              )
          )}
      </div>
      {isSuccess && reviews.items.length === 0 && (
        <div className='flex flex-col items-center gap-2 rounded-xl bg-gray-100 py-16 text-gray-500'>
          <MessageSquare size={40} />
          <p>No reviews yet</p>
        </div>
      )}
      {reviews && reviews.items.length > 0 && page.pageSize > 3 && (
        <ListPagination
          totalPages={reviews.totalPages}
          hasNextPage={reviews.hasNext}
          hasPreviousPage={reviews.hasPrevious}
        />
      )}
    </div>
  );
}
