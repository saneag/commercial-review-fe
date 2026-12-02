import { useEffect, useMemo, useState } from 'react';

import { formatDistanceToNow } from 'date-fns';
import { Heart, MessageSquare, Store } from 'lucide-react';
import Link from 'next/link';

import { Button } from '@/app/components/ui/button';
import { Card, CardContent, CardHeader } from '@/app/components/ui/card';
import { Skeleton } from '@/app/components/ui/skeleton';
import { useGetMyCommentsQuery } from '@/app/redux/features/commentApi/commentApi';
import { UserCommentType } from '@/app/types/comment/UserCommentType';

const PAGE_SIZE = 10;

export default function MyComments() {
  const [pageNumber, setPageNumber] = useState(1);
  const [comments, setComments] = useState<UserCommentType[]>([]);

  const { data, isLoading, isFetching } = useGetMyCommentsQuery({
    pageNumber,
    pageSize: PAGE_SIZE,
  });

  useEffect(() => {
    if (!data) return;

    setComments((current) => {
      const known = new Set(current.map((comment) => comment.id));
      const added = data.items.filter((comment) => !known.has(comment.id));

      return data.currentPage === 1 ? data.items : [...current, ...added];
    });
  }, [data]);

  const groups = useMemo(() => {
    const byBusiness = new Map<number, UserCommentType[]>();

    comments.forEach((comment) => {
      byBusiness.set(comment.businessId, [
        ...(byBusiness.get(comment.businessId) ?? []),
        comment,
      ]);
    });

    return Array.from(byBusiness.values());
  }, [comments]);

  return (
    <section className='space-y-3'>
      <h2 className='text-2xl'>
        My comments
        {data && data.totalCount > 0 && (
          <span className='ml-2 text-base text-gray-500'>
            ({data.totalCount})
          </span>
        )}
      </h2>

      {isLoading && (
        <div className='space-y-3' aria-hidden>
          <Skeleton className='h-28 w-full rounded-xl' />
          <Skeleton className='h-28 w-full rounded-xl' />
        </div>
      )}

      {data && data.totalCount === 0 && (
        <div className='flex flex-col items-center gap-2 rounded-xl bg-gray-100 py-12 text-gray-500'>
          <MessageSquare size={40} />
          <p>You haven&apos;t written any comments yet</p>
        </div>
      )}

      {groups.map((group) => {
        const { businessId, businessTitle } = group[0];

        return (
          <Card key={businessId}>
            <CardHeader className='pb-3'>
              <Link
                href={`/businesses/${businessId}`}
                className='flex items-center gap-2 text-xl'
              >
                <Store size={20} />
                <span>{businessTitle}</span>
              </Link>
            </CardHeader>
            <CardContent className='space-y-4'>
              {group.map((comment) => (
                <div key={comment.id} className='space-y-1 border-t pt-3'>
                  <p className='whitespace-pre-wrap'>{comment.text}</p>
                  <div className='flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-gray-500'>
                    <span>
                      {formatDistanceToNow(new Date(comment.createdDate), {
                        addSuffix: true,
                      })}
                      {comment.wasEdited && ' (edited)'}
                    </span>
                    <span className='flex items-center gap-1'>
                      <Heart size={14} />
                      {comment.likesCount}
                    </span>
                    <Link
                      href={`/businesses/${businessId}/reviews`}
                      className='text-blue-500'
                    >
                      View reviews
                    </Link>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        );
      })}

      {data?.hasNext && (
        <div className='flex justify-center'>
          <Button
            variant='outline'
            disabled={isFetching}
            onClick={() => setPageNumber((current) => current + 1)}
          >
            Load more
          </Button>
        </div>
      )}
    </section>
  );
}
