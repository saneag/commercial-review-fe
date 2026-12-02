import { useState } from 'react';

import { Clock, Plus } from 'lucide-react';
import Link from 'next/link';

import BusinessCard from '@/app/components/businessesList/businessCard/BusinessCard';
import BusinessCardSkeleton from '@/app/components/businessesList/businessCard/BusinessCardSkeleton';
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
import {
  useCancelBusinessRequestMutation,
  useGetMyBusinessesQuery,
} from '@/app/redux/features/businessApi/businessApi';
import {
  BusinessStatusEnum,
  BusinessType,
} from '@/app/types/business/BusinessType';
import { showToastSuccess } from '@/app/utils/showToastMessage';

export default function MyBusiness() {
  const { data: businesses, isLoading } = useGetMyBusinessesQuery();
  const [cancelRequest, { isLoading: isCancelling }] =
    useCancelBusinessRequestMutation();
  const [businessToCancel, setBusinessToCancel] = useState<BusinessType | null>(
    null
  );

  const handleCancel = async () => {
    if (!businessToCancel) return;

    try {
      await cancelRequest(businessToCancel.id).unwrap();
      showToastSuccess('Business request cancelled');
      setBusinessToCancel(null);
    } catch (error) {}
  };

  return (
    <section className='space-y-3'>
      <div className='flex items-center justify-between gap-3'>
        <h2 className='text-2xl'>
          My businesses
          {businesses && businesses.length > 0 && (
            <span className='ml-2 text-base text-gray-500'>
              ({businesses.length})
            </span>
          )}
        </h2>
        {businesses && businesses.length > 0 && (
          <Link href='/profile/business/create'>
            <Button className='space-x-1 bg-[#1db354] hover:bg-[#189a47]'>
              <span>Add a business</span>
              <Plus size={20} />
            </Button>
          </Link>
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
                <Button
                  variant='outline'
                  onClick={() => setBusinessToCancel(business)}
                  className='text-red-600 hover:text-red-700'
                >
                  Cancel request
                </Button>
              )}
              <Link href={`/profile/business/${business.id}/edit`}>
                <Button className='nm-flat-blue-500-sm hover:nm-flat-blue-600-sm'>
                  Edit business
                </Button>
              </Link>
            </div>
          </div>
        );
      })}

      {!isLoading && businesses?.length === 0 && (
        <div className='flex items-center justify-between gap-3 rounded-xl bg-gray-100 p-4 text-gray-500'>
          <p>You haven&apos;t added a business yet.</p>
          <Link href='/profile/business/create'>
            <Button className='space-x-1 bg-[#1db354] hover:bg-[#189a47]'>
              <span>Add a business</span>
              <Plus size={20} />
            </Button>
          </Link>
        </div>
      )}

      <Dialog
        open={businessToCancel !== null}
        onOpenChange={(open) => {
          if (!open) setBusinessToCancel(null);
        }}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Cancel this request?</DialogTitle>
            <DialogDescription>
              {businessToCancel && `"${businessToCancel.title}"`} and its images
              will be deleted. You can submit a new request later.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant='outline' onClick={() => setBusinessToCancel(null)}>
              Keep request
            </Button>
            <Button
              variant='destructive'
              disabled={isCancelling}
              onClick={handleCancel}
            >
              Cancel request
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </section>
  );
}
