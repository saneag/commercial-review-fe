'use client';

import { useState } from 'react';

import { formatDistanceToNow } from 'date-fns';
import { Check, ClipboardCheck, ImageOff, MapPin, X } from 'lucide-react';
import Image from 'next/image';

import TimeoutGuard from '@/app/components/TimeoutGuard';
import { Badge } from '@/app/components/ui/badge';
import { Button } from '@/app/components/ui/button';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from '@/app/components/ui/card';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/app/components/ui/dialog';
import { Skeleton } from '@/app/components/ui/skeleton';
import { Textarea } from '@/app/components/ui/textarea';
import { dashboardRoles } from '@/app/constants/routes';
import { useIsTimedOut } from '@/app/hooks/useIsTimedOut';
import RoleGuard from '@/app/providers/RoleGuard';
import {
  useApproveBusinessRequestMutation,
  useGetBusinessRequestsQuery,
  useRejectBusinessRequestMutation,
} from '@/app/redux/features/businessApi/businessApi';
import { BusinessRequestType } from '@/app/types/business/BusinessType';
import { categoryEnumToText } from '@/app/types/enums/CategoryFilterEnum';
import { showToastSuccess } from '@/app/utils/showToastMessage';

const PAGE_SIZE = 10;

function BusinessRequestsPage() {
  const [pageNumber, setPageNumber] = useState(1);
  const { isTimedOut } = useIsTimedOut();
  const [rejecting, setRejecting] = useState<BusinessRequestType | null>(null);
  const [reason, setReason] = useState('');

  const { data, isLoading } = useGetBusinessRequestsQuery({
    pageNumber,
    pageSize: PAGE_SIZE,
  });
  const [approve, { isLoading: isApproving }] =
    useApproveBusinessRequestMutation();
  const [reject, { isLoading: isRejecting }] =
    useRejectBusinessRequestMutation();

  const handleApprove = async (request: BusinessRequestType) => {
    try {
      await approve(request.business.id).unwrap();
      showToastSuccess(`"${request.business.title}" approved`);
    } catch (error) {}
  };

  const handleReject = async () => {
    if (!rejecting) return;

    try {
      await reject({
        businessId: rejecting.business.id,
        reason: reason.trim(),
      }).unwrap();
      showToastSuccess(`"${rejecting.business.title}" rejected`);
      setRejecting(null);
      setReason('');
    } catch (error) {}
  };

  return (
    <div className='my-10 space-y-4'>
      <h1 className='flex items-center gap-2 text-3xl'>
        <ClipboardCheck />
        Business requests
        {data && data.totalCount > 0 && (
          <Badge className='bg-amber-500 hover:bg-amber-500'>
            {data.totalCount}
          </Badge>
        )}
      </h1>

      {isLoading && (
        <div className='space-y-3' aria-hidden>
          <Skeleton className='h-44 w-full rounded-xl' />
          <Skeleton className='h-44 w-full rounded-xl' />
        </div>
      )}

      {data && data.items.length === 0 && (
        <div className='flex flex-col items-center gap-2 rounded-xl bg-white py-16 text-gray-500'>
          <ClipboardCheck size={40} />
          <p>No pending requests</p>
        </div>
      )}

      {data?.items.map((request) => {
        const { business } = request;

        return (
          <Card key={business.id}>
            <CardHeader className='flex flex-row flex-wrap gap-3'>
              {business.logoPath ? (
                <Image
                  src={business.logoPath}
                  alt={business.title}
                  width={0}
                  height={0}
                  sizes='100vw'
                  className='h-16 w-auto'
                />
              ) : (
                <div className='flex h-16 w-16 items-center justify-center rounded-full bg-gray-200'>
                  <ImageOff />
                </div>
              )}
              <div className='flex-1 space-y-1'>
                <p className='text-2xl'>{business.title}</p>
                <p>{business.shortDescription}</p>
                <p className='text-sm text-gray-500'>
                  Requested by {request.ownerName} ({request.ownerEmail}){' '}
                  {formatDistanceToNow(new Date(request.createdDate), {
                    addSuffix: true,
                  })}
                </p>
              </div>
            </CardHeader>
            <CardContent className='space-y-3'>
              {business.fullDescription && (
                <p className='whitespace-pre-wrap text-sm'>
                  {business.fullDescription}
                </p>
              )}
              <div className='flex flex-wrap items-center gap-3'>
                <Badge className='bg-pink-400 hover:bg-pink-400'>
                  {categoryEnumToText(business.category)}
                </Badge>
                <span className='flex items-center gap-1 text-sm'>
                  <MapPin size={16} />
                  {business.address.street}
                </span>
              </div>
              {business.galleryPhotos.length > 0 && (
                <div className='flex flex-wrap gap-2'>
                  {business.galleryPhotos.map((photo) => (
                    <Image
                      key={photo.id}
                      src={photo.path}
                      alt=''
                      width={0}
                      height={0}
                      sizes='100vw'
                      className='h-20 w-auto rounded-md'
                    />
                  ))}
                </div>
              )}
            </CardContent>
            <CardFooter className='justify-end gap-2'>
              <TimeoutGuard>
                <Button
                  variant='outline'
                  className='gap-1 text-red-600 hover:text-red-700'
                  disabled={isTimedOut}
                  onClick={() => setRejecting(request)}
                >
                  <X size={16} />
                  Reject
                </Button>
              </TimeoutGuard>
              <TimeoutGuard>
                <Button
                  className='gap-1 bg-[#1db354] hover:bg-[#189a47]'
                  disabled={isApproving || isTimedOut}
                  onClick={() => handleApprove(request)}
                >
                  <Check size={16} />
                  Approve
                </Button>
              </TimeoutGuard>
            </CardFooter>
          </Card>
        );
      })}

      {data && data.totalPages > 1 && (
        <div className='flex items-center justify-center gap-3'>
          <Button
            variant='outline'
            disabled={!data.hasPrevious}
            onClick={() => setPageNumber((current) => current - 1)}
          >
            Previous
          </Button>
          <span className='text-sm text-gray-500'>
            {data.currentPage} of {data.totalPages}
          </span>
          <Button
            variant='outline'
            disabled={!data.hasNext}
            onClick={() => setPageNumber((current) => current + 1)}
          >
            Next
          </Button>
        </div>
      )}

      <Dialog
        open={rejecting !== null}
        onOpenChange={(open) => {
          if (!open) {
            setRejecting(null);
            setReason('');
          }
        }}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Reject this request?</DialogTitle>
            <DialogDescription>
              {rejecting && `"${rejecting.business.title}"`} will be deleted and{' '}
              {rejecting?.ownerName} will be notified. You can add a reason.
            </DialogDescription>
          </DialogHeader>
          <Textarea
            value={reason}
            maxLength={500}
            placeholder='Reason (optional)'
            onChange={(event) => setReason(event.target.value)}
          />
          <DialogFooter>
            <Button variant='outline' onClick={() => setRejecting(null)}>
              Cancel
            </Button>
            <Button
              variant='destructive'
              disabled={isRejecting}
              onClick={handleReject}
            >
              Reject
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default RoleGuard(BusinessRequestsPage, dashboardRoles.requests);
