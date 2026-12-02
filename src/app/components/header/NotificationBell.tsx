import { useState } from 'react';

import { formatDistanceToNow } from 'date-fns';
import { Bell, CheckCheck } from 'lucide-react';
import Link from 'next/link';

import { Button } from '@/app/components/ui/button';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/app/components/ui/popover';
import {
  useGetNotificationsQuery,
  useGetUnreadNotificationsCountQuery,
  useMarkAllNotificationsReadMutation,
  useMarkNotificationReadMutation,
} from '@/app/redux/features/notificationApi/notificationApi';
import { useAppSelector } from '@/app/redux/store';
import {
  NotificationType,
  NotificationTypeEnum,
} from '@/app/types/notification/NotificationType';

const POLLING_INTERVAL_MS = 30000;

const describe = (n: NotificationType) => {
  const actor = n.actorName ?? 'Someone';
  const business = n.businessTitle ? `"${n.businessTitle}"` : 'a business';

  switch (n.type) {
    case NotificationTypeEnum.BusinessRequested:
      return {
        text: `${actor} requested to add ${business}`,
        href: '/dashboard/requests',
      };
    case NotificationTypeEnum.BusinessApproved:
      return {
        text: `Your business ${business} was approved`,
        href: n.businessId
          ? `/businesses/${n.businessId}`
          : '/dashboard/businesses',
      };
    case NotificationTypeEnum.BusinessRejected:
      return {
        text: `Your business ${business} was not created`,
        href: '/dashboard/businesses',
      };
    case NotificationTypeEnum.BusinessCancelled:
      return {
        text: `You cancelled the request for ${business}`,
        href: '/dashboard/businesses',
      };
    case NotificationTypeEnum.ReviewCommented:
      return {
        text: `${actor} commented on your review of ${business}`,
        href: `/businesses/${n.businessId}/reviews`,
      };
    case NotificationTypeEnum.ReviewLiked:
      return {
        text: `${actor} liked your review of ${business}`,
        href: `/businesses/${n.businessId}/reviews`,
      };
    case NotificationTypeEnum.CommentLiked:
      return {
        text: `${actor} liked your comment on ${business}`,
        href: `/businesses/${n.businessId}/reviews`,
      };
    case NotificationTypeEnum.ReportReceived:
      return {
        text: `${actor} reported content that needs review`,
        href: '/dashboard/reports',
      };
    case NotificationTypeEnum.ContentRemoved:
      return {
        text: n.businessTitle
          ? `Your content on ${business} was removed by a moderator`
          : 'Your content was removed by a moderator',
        href: n.businessId ? `/businesses/${n.businessId}` : '/profile',
      };
    default:
      return { text: 'New notification', href: '/profile' };
  }
};

export default function NotificationBell() {
  const isAuth = useAppSelector((state) => state.user.isAuth);
  const [open, setOpen] = useState(false);

  const { data: unreadCount = 0 } = useGetUnreadNotificationsCountQuery(
    undefined,
    { skip: !isAuth, pollingInterval: POLLING_INTERVAL_MS }
  );

  const { data: notifications, isLoading } = useGetNotificationsQuery(
    { pageNumber: 1, pageSize: 20 },
    { skip: !isAuth || !open, refetchOnMountOrArgChange: true }
  );

  const [markRead] = useMarkNotificationReadMutation();
  const [markAllRead] = useMarkAllNotificationsReadMutation();

  if (!isAuth) return null;

  const handleOpenNotification = (notification: NotificationType) => {
    if (!notification.isRead) markRead(notification.id);
    setOpen(false);
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant='ghost'
          size='icon'
          className='relative rounded-full'
          aria-label='Notifications'
        >
          <Bell size={20} />
          {unreadCount > 0 && (
            <span className='absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1 text-xs font-semibold text-white'>
              {unreadCount > 99 ? '99+' : unreadCount}
            </span>
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent
        align='end'
        className='w-[min(24rem,calc(100vw-1.5rem))] p-0'
      >
        <div className='flex items-center justify-between border-b px-4 py-3'>
          <span className='font-semibold'>Notifications</span>
          <Button
            variant='link'
            className='h-fit gap-1 p-0 text-sm'
            disabled={unreadCount === 0}
            onClick={() => markAllRead()}
          >
            <CheckCheck size={16} />
            Mark all as read
          </Button>
        </div>
        <div className='max-h-96 overflow-y-auto'>
          {isLoading && (
            <p className='p-4 text-center text-sm text-gray-500'>Loading...</p>
          )}
          {notifications && notifications.items.length === 0 && (
            <p className='p-6 text-center text-sm text-gray-500'>
              No notifications yet
            </p>
          )}
          {notifications?.items.map((notification) => {
            const { text, href } = describe(notification);

            return (
              <Link
                key={notification.id}
                href={href}
                onClick={() => handleOpenNotification(notification)}
                className={`flex gap-3 border-b px-4 py-3 text-sm last:border-b-0 hover:bg-gray-100 ${notification.isRead ? '' : 'bg-blue-50'}`}
              >
                <span
                  className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${notification.isRead ? 'bg-transparent' : 'bg-blue-500'}`}
                />
                <span className='flex-1 space-y-0.5'>
                  <span className='block'>{text}</span>
                  {notification.message && (
                    <span className='block text-gray-500'>
                      Reason: {notification.message}
                    </span>
                  )}
                  <span className='block text-xs text-gray-400'>
                    {formatDistanceToNow(new Date(notification.createdDate), {
                      addSuffix: true,
                    })}
                  </span>
                </span>
              </Link>
            );
          })}
        </div>
      </PopoverContent>
    </Popover>
  );
}
