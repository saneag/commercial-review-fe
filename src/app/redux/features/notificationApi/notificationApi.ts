import { apiSlice } from '@/app/redux/features/baseQuery';
import { NotificationType } from '@/app/types/notification/NotificationType';
import { ResponseType } from '@/app/types/ResponseType';

const notificationApiWithTag = apiSlice.enhanceEndpoints({
  addTagTypes: ['Notifications', 'UnreadNotifications'],
});

export const notificationApi = notificationApiWithTag.injectEndpoints({
  endpoints: (builder) => ({
    getNotifications: builder.query<
      ResponseType<NotificationType>,
      { pageNumber: number; pageSize: number }
    >({
      query: (params) => ({ url: '/notifications', params }),
      providesTags: ['Notifications'],
    }),
    getUnreadNotificationsCount: builder.query<number, void>({
      query: () => '/notifications/unread-count',
      providesTags: ['UnreadNotifications'],
      extraOptions: { maxRetries: 0 },
    }),
    markNotificationRead: builder.mutation<void, number>({
      query: (id) => ({ url: `/notifications/${id}/read`, method: 'POST' }),
      invalidatesTags: ['Notifications', 'UnreadNotifications'],
      extraOptions: { maxRetries: 0 },
    }),
    markAllNotificationsRead: builder.mutation<void, void>({
      query: () => ({ url: '/notifications/read-all', method: 'POST' }),
      invalidatesTags: ['Notifications', 'UnreadNotifications'],
      extraOptions: { maxRetries: 0 },
    }),
  }),
});

export const {
  useGetNotificationsQuery,
  useGetUnreadNotificationsCountQuery,
  useMarkNotificationReadMutation,
  useMarkAllNotificationsReadMutation,
} = notificationApi;
