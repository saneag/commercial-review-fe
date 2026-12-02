import { useEffect, useState } from 'react';

import { Store } from 'lucide-react';
import { useSearchParams } from 'next/navigation';

import AddBusinessButton from '@/app/components/businessesList/AddBusinessButton';
import BusinessCard from '@/app/components/businessesList/businessCard/BusinessCard';
import BusinessCardSkeleton from '@/app/components/businessesList/businessCard/BusinessCardSkeleton';
import ListToolbarSkeleton from '@/app/components/ListToolbarSkeleton';
import ListTypeChangeButtons from '@/app/components/ListTypeChangeButtons';
import ListPagination from '@/app/components/pagination/ListPagination';
import SortDropdown from '@/app/components/SortDropdown';
import { businessSortOptions } from '@/app/constants/sortDropdownOptions';
import { useGetBusinessesQuery } from '@/app/redux/features/businessApi/businessApi';
import {
  resetBusinessFilters,
  setBusinessSortFilter,
} from '@/app/redux/features/slices/businessFilterSlice';
import {
  resetPagination,
  setPage,
} from '@/app/redux/features/slices/paginationSlice';
import { useAppDispatch, useAppSelector } from '@/app/redux/store';
import { ListType } from '@/app/types/ListType';
import { showToastError } from '@/app/utils/showToastMessage';

interface BusinessesListProps {
  showAddBusinessButton?: boolean;
}

export default function BusinessesList({
  showAddBusinessButton = false,
}: BusinessesListProps) {
  const dispatch = useAppDispatch();
  const searchParams = useSearchParams();

  const [listType, setListType] = useState<ListType>(ListType.List);
  const [isPageReady, setIsPageReady] = useState(false);

  const page = useAppSelector((state) => state.pagination);
  const filter = useAppSelector((state) => state.businessFilter);

  const pageIndex = searchParams.get('pageIndex') || 1;
  const pageSize = searchParams.get('pageSize') || 6;

  useEffect(() => {
    dispatch(
      setPage({
        pageIndex: Number(pageIndex),
        pageSize: Number(pageSize),
      })
    );

    setIsPageReady(true);

    return () => {
      dispatch(resetPagination());
    };
  }, [dispatch, pageIndex, pageSize]);

  useEffect(() => {
    return () => {
      dispatch(resetBusinessFilters());
    };
  }, [dispatch]);

  const {
    data: businesses,
    isSuccess,
    isLoading,
    isError,
  } = useGetBusinessesQuery(
    {
      pageNumber: page.pageIndex,
      pageSize: page.pageSize,
      categories: filter.category,
      minGrade: filter.rating,
      search: filter.search,
      sortBy: filter.sort.sortBy,
      sortDirection: filter.sort.sortDirection,
    },
    { refetchOnMountOrArgChange: true, skip: !isPageReady }
  );

  useEffect(() => {
    if (isError) {
      showToastError('Error fetching businesses');
    }
  }, [isError]);

  // useQueryParams({
  //   page,
  // });

  return (
    <div className='space-y-4'>
      <div className='flex flex-wrap items-center justify-between gap-3 pr-3 max-sm:justify-center'>
        <div>{showAddBusinessButton && <AddBusinessButton />}</div>
        <div className='flex flex-wrap-reverse items-center justify-end gap-3 max-sm:justify-center'>
          {isLoading || !isPageReady ? (
            <ListToolbarSkeleton />
          ) : (
            <>
              <div className='max-lg:hidden'>
                <SortDropdown
                  sortBy={filter.sort.sortBy}
                  sortDirection={filter.sort.sortDirection}
                  sortOptions={businessSortOptions}
                  setSortFilter={setBusinessSortFilter}
                />
              </div>
              <ListTypeChangeButtons
                listType={listType}
                setListType={setListType}
              />
            </>
          )}
        </div>
      </div>
      <div
        className={`gap-4 ${listType === ListType.List ? 'flex w-full flex-col' : 'grid grid-cols-2 max-md:grid-cols-1'}`}
      >
        {(isLoading || !isPageReady) &&
          Array.from({ length: page.pageSize }, (_, index) => (
            <BusinessCardSkeleton key={index} />
          ))}
        {isSuccess &&
          businesses.items.map((business) => (
            <BusinessCard key={business.id} business={business} />
          ))}
      </div>
      {isSuccess && businesses.items.length === 0 && (
        <div className='flex flex-col items-center gap-2 rounded-xl bg-gray-100 py-16 text-gray-500'>
          <Store size={40} />
          <p>No businesses found</p>
        </div>
      )}
      {businesses && businesses.items.length > 0 && (
        <ListPagination
          totalPages={businesses.totalPages}
          hasNextPage={businesses.hasNext}
          hasPreviousPage={businesses.hasPrevious}
        />
      )}
    </div>
  );
}
