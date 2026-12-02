import { useState } from 'react';

import { Clock, Plus, Store } from 'lucide-react';
import Link from 'next/link';

import BusinessCard from '@/app/components/businessesList/businessCard/BusinessCard';
import BusinessCardSkeleton from '@/app/components/businessesList/businessCard/BusinessCardSkeleton';
import ListPagination from '@/app/components/pagination/ListPagination';
import SearchInput from '@/app/components/SearchInput';
import TimeoutGuard from '@/app/components/TimeoutGuard';
import TimeoutLinkButton from '@/app/components/TimeoutLinkButton';
import { Badge } from '@/app/components/ui/badge';
import { Button } from '@/app/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/app/components/ui/dialog';
import { useIsTimedOut } from '@/app/hooks/useIsTimedOut';
import { useUrlPagination } from '@/app/hooks/useUrlPagination';
import {
  useDeleteBusinessMutation,
  useGetBusinessesQuery,
} from '@/app/redux/features/businessApi/businessApi';
import { setPageIndex } from '@/app/redux/features/slices/paginationSlice';
import { useAppDispatch, useAppSelector } from '@/app/redux/store';
import {
  BusinessStatusEnum,
  BusinessType,
} from '@/app/types/business/BusinessType';
import { CategoryFilterEnum } from '@/app/types/enums/CategoryFilterEnum';
import { RatingFilterEnum } from '@/app/types/enums/RatingFilterEnum';
import { BusinessSortByEnum, SortDirectionEnum } from '@/app/types/SortType';
import { canCreateBusiness } from '@/app/utils/permissions';
import { showToastSuccess } from '@/app/utils/showToastMessage';

const PAGE_SIZE = 6;

export default function AllBusinessesView() {
  const dispatch = useAppDispatch();
  const role = useAppSelector((state) => state.user.role);
  const { isTimedOut } = useIsTimedOut();
  const { page, isPageReady } = useUrlPagination(PAGE_SIZE);
  const [searchInput, setSearchInput] = useState('');
  const [search, setSearch] = useState('');
  const [businessToDelete, setBusinessToDelete] = useState<BusinessType | null>(
    null
  );

  const { data, isLoading } = useGetBusinessesQuery(
    {
      pageNumber: page.pageIndex,
      pageSize: page.pageSize,
      search,
      categories: [CategoryFilterEnum.ALL],
      minGrade: RatingFilterEnum.ALL,
      sortBy: BusinessSortByEnum.UpdatedDate,
      sortDirection: SortDirectionEnum.Descending,
    },
    { skip: !isPageReady }
  );
  const [deleteBusiness, { isLoading: isDeleting }] =
    useDeleteBusinessMutation();

  const handleSearch = (value: string) => {
    setSearch(value.trim());
    dispatch(setPageIndex(1));
  };

  const handleDelete = async () => {
    if (!businessToDelete) return;

    try {
      await deleteBusiness(businessToDelete.id).unwrap();
      showToastSuccess(`"${businessToDelete.title}" deleted`);
      setBusinessToDelete(null);
    } catch (error) {}
  };

  const showSkeleton = isLoading || !isPageReady;

  return (
    <div className='space-y-4'>
      <div className='flex flex-wrap items-center justify-between gap-3'>
        <h1 className='text-3xl'>Businesses</h1>
        {canCreateBusiness(role) && (
          <TimeoutLinkButton
            href='/dashboard/businesses/create'
            className='space-x-1 bg-[#1db354] hover:bg-[#189a47]'
          >
            <span>Add a business</span>
            <Plus size={20} />
          </TimeoutLinkButton>
        )}
      </div>

      <div className='max-w-md'>
        <SearchInput
          search={searchInput}
          setSearch={setSearchInput}
          onSearch={handleSearch}
          placeholder='Search businesses'
        />
      </div>

      {showSkeleton &&
        Array.from({ length: 3 }, (_, index) => (
          <BusinessCardSkeleton key={index} />
        ))}

      {data?.items.map((business) => (
        <div key={business.id} className='space-y-2'>
          <div className='flex flex-wrap items-center gap-2'>
            {business.status === BusinessStatusEnum.Pending ? (
              <Badge className='gap-1 bg-amber-500 hover:bg-amber-500'>
                <Clock size={12} />
                Pending
              </Badge>
            ) : (
              <Badge className='bg-[#1db354] hover:bg-[#1db354]'>
                Approved
              </Badge>
            )}
            <span className='text-sm text-gray-500'>
              Owner: {business.ownerName ?? `User #${business.ownerId}`}
            </span>
          </div>
          <BusinessCard business={business} />
          <div className='flex justify-end gap-2'>
            <TimeoutGuard>
              <Button
                variant='outline'
                className='text-red-600 hover:text-red-700'
                disabled={isTimedOut}
                onClick={() => setBusinessToDelete(business)}
              >
                Delete
              </Button>
            </TimeoutGuard>
            <TimeoutLinkButton
              href={`/dashboard/businesses/${business.id}/edit`}
              className='nm-flat-blue-500-sm hover:nm-flat-blue-600-sm'
            >
              Edit business
            </TimeoutLinkButton>
          </div>
        </div>
      ))}

      {data && data.items.length === 0 && (
        <div className='flex flex-col items-center gap-2 rounded-xl bg-white py-16 text-gray-500'>
          <Store size={40} />
          <p>No businesses found</p>
        </div>
      )}

      {data && data.items.length > 0 && (
        <ListPagination
          totalPages={data.totalPages}
          hasNextPage={data.hasNext}
          hasPreviousPage={data.hasPrevious}
        />
      )}

      <Dialog
        open={businessToDelete !== null}
        onOpenChange={(open) => {
          if (!open) setBusinessToDelete(null);
        }}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete this business?</DialogTitle>
            <DialogDescription>
              {businessToDelete && `"${businessToDelete.title}"`}, its reviews
              and images will be deleted permanently.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant='outline' onClick={() => setBusinessToDelete(null)}>
              Cancel
            </Button>
            <Button
              variant='destructive'
              disabled={isDeleting}
              onClick={handleDelete}
            >
              Delete
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
