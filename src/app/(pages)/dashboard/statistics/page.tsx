'use client';

import { format } from 'date-fns';
import { BarChart3, MessageSquare, Star, Store, ThumbsUp } from 'lucide-react';
import Link from 'next/link';
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';

import RatingStars from '@/app/components/RatingStars';
import { Card, CardContent, CardHeader } from '@/app/components/ui/card';
import { Skeleton } from '@/app/components/ui/skeleton';
import { dashboardRoles } from '@/app/constants/routes';
import RoleGuard from '@/app/providers/RoleGuard';
import { useGetStatisticsQuery } from '@/app/redux/features/statisticsApi/statisticsApi';
import { roundTo } from '@/app/utils/roundTo';

function StatisticsSkeleton() {
  return (
    <div className='space-y-4' aria-hidden>
      <div className='grid grid-cols-2 gap-4 lg:grid-cols-4'>
        {Array.from({ length: 4 }, (_, index) => (
          <Skeleton key={index} className='h-24 w-full rounded-xl' />
        ))}
      </div>
      <Skeleton className='h-80 w-full rounded-xl' />
      <Skeleton className='h-60 w-full rounded-xl' />
    </div>
  );
}

function StatisticsPage() {
  const { data, isLoading } = useGetStatisticsQuery();

  const totalCards = data && [
    { label: 'Businesses', value: data.totals.businesses, icon: Store },
    { label: 'Reviews', value: data.totals.reviews, icon: MessageSquare },
    { label: 'Review likes', value: data.totals.likes, icon: ThumbsUp },
    {
      label: 'Average rating',
      value:
        data.totals.reviews > 0 ? roundTo(data.totals.averageRating, 1) : '-',
      icon: Star,
    },
  ];

  return (
    <div className='my-10 space-y-4'>
      <h1 className='flex items-center gap-2 text-3xl'>
        <BarChart3 />
        Statistics
      </h1>

      {isLoading && <StatisticsSkeleton />}

      {data && data.totals.businesses === 0 && (
        <div className='flex flex-col items-center gap-2 rounded-xl bg-white py-16 text-gray-500'>
          <BarChart3 size={40} />
          <p>No statistics yet. Add a business to start collecting data.</p>
          <Link href='/dashboard/businesses/create' className='text-blue-500'>
            Add a business
          </Link>
        </div>
      )}

      {data && data.totals.businesses > 0 && totalCards && (
        <>
          <div className='grid grid-cols-2 gap-4 lg:grid-cols-4'>
            {totalCards.map(({ label, value, icon: Icon }) => (
              <Card key={label}>
                <CardContent className='flex items-center gap-3 p-4'>
                  <Icon className='text-gray-500' />
                  <div>
                    <p className='text-2xl font-semibold'>{value}</p>
                    <p className='text-sm text-gray-500'>{label}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card>
            <CardHeader className='pb-2 text-xl'>
              Average rating of new reviews
            </CardHeader>
            <CardContent>
              <div className='h-72 w-full'>
                <ResponsiveContainer width='100%' height='100%'>
                  <LineChart data={data.ratingTrend}>
                    <CartesianGrid strokeDasharray='3 3' />
                    <XAxis dataKey='month' />
                    <YAxis domain={[0, 5]} ticks={[0, 1, 2, 3, 4, 5]} />
                    <Tooltip />
                    <Line
                      type='monotone'
                      dataKey='averageRating'
                      name='Average rating'
                      stroke='#1db354'
                      strokeWidth={2}
                      connectNulls
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className='pb-2 text-xl'>Businesses</CardHeader>
            <CardContent className='overflow-x-auto'>
              <table className='w-full text-left text-sm'>
                <thead className='text-gray-500'>
                  <tr>
                    <th className='py-2'>Business</th>
                    <th className='py-2'>Rating</th>
                    <th className='py-2'>Reviews</th>
                    <th className='py-2'>Likes</th>
                  </tr>
                </thead>
                <tbody>
                  {data.businesses.map((business) => (
                    <tr key={business.id} className='border-t'>
                      <td className='py-2'>
                        <Link
                          href={`/businesses/${business.id}`}
                          className='hover:underline'
                        >
                          {business.title}
                        </Link>
                      </td>
                      <td className='py-2'>
                        <span className='flex items-center gap-2'>
                          {roundTo(business.rating, 1)}
                          <RatingStars
                            starsCount={business.rating}
                            starSize={12}
                          />
                        </span>
                      </td>
                      <td className='py-2'>{business.reviewsCount}</td>
                      <td className='py-2'>{business.likes}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className='pb-2 text-xl'>Recent reviews</CardHeader>
            <CardContent className='space-y-3'>
              {data.recentReviews.length === 0 && (
                <p className='text-gray-500'>No reviews yet</p>
              )}
              {data.recentReviews.map((review, index) => (
                <div
                  key={review.id ?? index}
                  className='space-y-1 border-t pt-3 first:border-t-0 first:pt-0'
                >
                  <div className='flex flex-wrap items-center justify-between gap-2'>
                    <Link
                      href={`/businesses/${review.businessId}/reviews`}
                      className='font-semibold hover:underline'
                    >
                      {review.businessTitle}
                    </Link>
                    <span className='text-sm text-gray-500'>
                      {format(new Date(review.createdDate), 'dd.MM.yyyy HH:mm')}
                    </span>
                  </div>
                  <div className='flex items-center gap-2 text-sm text-gray-500'>
                    <span>{review.authorName}</span>
                    <RatingStars starsCount={review.rating} starSize={12} />
                  </div>
                  {review.text && (
                    <p className='line-clamp-3 whitespace-pre-wrap text-sm'>
                      {review.text}
                    </p>
                  )}
                </div>
              ))}
            </CardContent>
          </Card>
        </>
      )}
    </div>
  );
}

export default RoleGuard(StatisticsPage, dashboardRoles.statistics);
