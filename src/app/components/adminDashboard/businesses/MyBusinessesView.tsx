import { useState } from 'react';

import { Clock, Plus, Store } from 'lucide-react';

import CancelRequestDialog from '@/app/components/adminDashboard/businesses/CancelRequestDialog';
import BusinessCard from '@/app/components/businessesList/businessCard/BusinessCard';
import BusinessCardSkeleton from '@/app/components/businessesList/businessCard/BusinessCardSkeleton';
import ListPagination from '@/app/components/pagination/ListPagination';
import TimeoutGuard from '@/app/components/TimeoutGuard';
import TimeoutLinkButton from '@/app/components/TimeoutLinkButton';
import { Badge } from '@/app/components/ui/badge';
import { Button } from '@/app/components/ui/button';
import { useIsTimedOut } from '@/app/hooks/useIsTimedOut';
import { useUrlPagination } from '@/app/hooks/useUrlPagination';
import { useGetMyBusinessesQuery } from '@/app/redux/features/businessApi/businessApi';
import {
  BusinessStatusEnum,
  BusinessType,
} from '@/app/types/business/BusinessType';

const PAGE_SIZE = 6;

export default function MyBusinessesView() {
  const { isTimedOut } = useIsTimedOut();
  const { page, isPageReady } = useUrlPagination(PAGE_SIZE);
  const [businessToCancel, setBusinessToCancel] = useState<BusinessType | null>(
    null
  );

  const { data, isLoading } = useGetMyBusinessesQuery(
    { pageNumber: page.pageIndex, pageSize: page.pageSize },
    { skip: !isPageReady }
  );

  const showSkeleton = isLoading || !isPageReady;

  return (
    <div className='space-y-4'>
      <div className='flex flex-wrap items-center justify-between gap-3'>
        <h1 className='text-3xl'>
          My businesses
          {data && data.totalCount > 0 && (
            <span className='ml-2 text-base text-gray-500'>
              ({data.totalCount})
            </span>
          )}
        </h1>
        <TimeoutLinkButton
          href='/dashboard/businesses/create'
          className='space-x-1 bg-[#1db354] hover:bg-[#189a47]'
        >
          <span>Add a business</span>
          <Plus size={20} />
        </TimeoutLinkButton>
      </div>

      {showSkeleton &&
        Array.from({ length: 3 }, (_, index) => (
          <BusinessCardSkeleton key={index} />
        ))}

      {data?.items.map((business) => {
        const isPending = business.status === BusinessStatusEnum.Pending;

        return (
          <div key={business.id} className='space-y-2'>
            {isPending && (
              <Badge className='gap-1 bg-amber-500 hover:bg-amber-500'>
                <Clock size={12} />
                Pending approval
              </Badge>
            )}
            <BusinessCard business={business} />
            <div className='flex justify-end gap-2'>
              {isPending && (
                <TimeoutGuard>
                  <Button
                    variant='outline'
                    disabled={isTimedOut}
                    onClick={() => setBusinessToCancel(business)}
                    className='text-red-600 hover:text-red-700'
                  >
                    Cancel request
                  </Button>
                </TimeoutGuard>
              )}
              <TimeoutLinkButton
                href={`/dashboard/businesses/${business.id}/edit`}
                className='nm-flat-blue-500-sm hover:nm-flat-blue-600-sm'
              >
                Edit business
              </TimeoutLinkButton>
            </div>
          </div>
        );
      })}

      {data && data.items.length === 0 && (
        <div className='flex flex-col items-center gap-2 rounded-xl bg-white py-16 text-gray-500'>
          <Store size={40} />
          <p>You haven&apos;t added a business yet.</p>
        </div>
      )}

      {data && data.items.length > 0 && (
        <ListPagination
          totalPages={data.totalPages}
          hasNextPage={data.hasNext}
          hasPreviousPage={data.hasPrevious}
        />
      )}

      <CancelRequestDialog
        business={businessToCancel}
        onClose={() => setBusinessToCancel(null)}
      />
    </div>
  );
}
