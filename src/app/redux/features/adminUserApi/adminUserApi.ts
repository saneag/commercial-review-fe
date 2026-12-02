import { apiSlice } from '@/app/redux/features/baseQuery';
import { UserRoleEnum } from '@/app/types/enums/UserRoleEnum';
import { ResponseType } from '@/app/types/ResponseType';
import {
  AdminUserQueryParams,
  AdminUserType,
} from '@/app/types/user/AdminUserType';

const adminUserApiWithTag = apiSlice.enhanceEndpoints({
  addTagTypes: ['AdminUsers'],
});

export const adminUserApi = adminUserApiWithTag.injectEndpoints({
  endpoints: (builder) => ({
    getAdminUsers: builder.query<
      ResponseType<AdminUserType>,
      AdminUserQueryParams
    >({
      query: (params) => ({ url: '/admin/users', params }),
      providesTags: ['AdminUsers'],
    }),
    changeUserRole: builder.mutation<void, { id: number; role: UserRoleEnum }>({
      query: ({ id, role }) => ({
        url: `/admin/users/${id}/role`,
        method: 'PUT',
        body: { role },
      }),
      invalidatesTags: (result, error) => (error ? [] : ['AdminUsers']),
      extraOptions: { maxRetries: 0 },
    }),
    banUser: builder.mutation<void, { id: number; reason: string }>({
      query: ({ id, reason }) => ({
        url: `/admin/users/${id}/ban`,
        method: 'POST',
        body: { reason },
      }),
      invalidatesTags: (result, error) => (error ? [] : ['AdminUsers']),
      extraOptions: { maxRetries: 0 },
    }),
    unbanUser: builder.mutation<void, number>({
      query: (id) => ({ url: `/admin/users/${id}/unban`, method: 'POST' }),
      invalidatesTags: (result, error) => (error ? [] : ['AdminUsers']),
      extraOptions: { maxRetries: 0 },
    }),
    timeoutUser: builder.mutation<
      void,
      { id: number; durationHours: number | null; reason: string }
    >({
      query: ({ id, ...body }) => ({
        url: `/admin/users/${id}/timeout`,
        method: 'POST',
        body,
      }),
      invalidatesTags: (result, error) => (error ? [] : ['AdminUsers']),
      extraOptions: { maxRetries: 0 },
    }),
    liftTimeout: builder.mutation<void, number>({
      query: (id) => ({
        url: `/admin/users/${id}/timeout/lift`,
        method: 'POST',
      }),
      invalidatesTags: (result, error) => (error ? [] : ['AdminUsers']),
      extraOptions: { maxRetries: 0 },
    }),
    deleteAdminUser: builder.mutation<void, number>({
      query: (id) => ({ url: `/admin/users/${id}`, method: 'DELETE' }),
      invalidatesTags: (result, error) => (error ? [] : ['AdminUsers']),
      extraOptions: { maxRetries: 0 },
    }),
  }),
});

export const {
  useGetAdminUsersQuery,
  useChangeUserRoleMutation,
  useBanUserMutation,
  useUnbanUserMutation,
  useTimeoutUserMutation,
  useLiftTimeoutMutation,
  useDeleteAdminUserMutation,
} = adminUserApi;
