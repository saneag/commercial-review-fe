import { useState } from 'react';

import { Clock, Plus } from 'lucide-react';
import Link from 'next/link';

import CancelRequestDialog from '@/app/components/adminDashboard/businesses/CancelRequestDialog';
import BusinessCard from '@/app/components/businessesList/businessCard/BusinessCard';
import BusinessCardSkeleton from '@/app/components/businessesList/businessCard/BusinessCardSkeleton';
import TimeoutGuard from '@/app/components/TimeoutGuard';
import TimeoutLinkButton from '@/app/components/TimeoutLinkButton';
import { Badge } from '@/app/components/ui/badge';
import { Button } from '@/app/components/ui/button';
import { useIsTimedOut } from '@/app/hooks/useIsTimedOut';
import { useGetMyBusinessesQuery } from '@/app/redux/features/businessApi/businessApi';
import { useAppSelector } from '@/app/redux/store';
import {
  BusinessStatusEnum,
  BusinessType,
} from '@/app/types/business/BusinessType';
import { canCreateBusiness } from '@/app/utils/permissions';

const MY_BUSINESSES_PAGE_SIZE = 6;

export default function MyBusiness() {
  const role = useAppSelector((state) => state.user.role);
  const canCreate = canCreateBusiness(role);
  const { isTimedOut } = useIsTimedOut();

  const { data, isLoading } = useGetMyBusinessesQuery(
    { pageNumber: 1, pageSize: MY_BUSINESSES_PAGE_SIZE },
    { skip: !canCreate }
  );
  const businesses = data?.items;
  const [businessToCancel, setBusinessToCancel] = useState<BusinessType | null>(
    null
  );

  if (!canCreate) return null;

  return (
    <section className='space-y-3'>
      <div className='flex items-center justify-between gap-3'>
        <h2 className='text-2xl'>
          My businesses
          {businesses && businesses.length > 0 && (
            <span className='ml-2 text-base text-gray-500'>
              ({data?.totalCount})
            </span>
          )}
        </h2>
        {businesses && businesses.length > 0 && (
          <TimeoutLinkButton
            href='/dashboard/businesses/create'
            className='space-x-1 bg-[#1db354] hover:bg-[#189a47]'
          >
            <span>Add a business</span>
            <Plus size={20} />
          </TimeoutLinkButton>
        )}
      </div>

      {isLoading && <BusinessCardSkeleton />}

      {businesses?.map((business) => {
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

      {data && data.totalCount > data.items.length && (
        <div className='flex justify-end'>
          <Link href='/dashboard/businesses' className='text-blue-500'>
            View all businesses
          </Link>
        </div>
      )}

      {!isLoading && businesses?.length === 0 && (
        <div className='flex items-center justify-between gap-3 rounded-xl bg-gray-100 p-4 text-gray-500'>
          <p>You haven&apos;t added a business yet.</p>
          <TimeoutLinkButton
            href='/dashboard/businesses/create'
            className='space-x-1 bg-[#1db354] hover:bg-[#189a47]'
          >
            <span>Add a business</span>
            <Plus size={20} />
          </TimeoutLinkButton>
        </div>
      )}

      <CancelRequestDialog
        business={businessToCancel}
        onClose={() => setBusinessToCancel(null)}
      />
    </section>
  );
}
