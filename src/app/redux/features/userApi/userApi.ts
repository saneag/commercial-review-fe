import { apiSlice } from '@/app/redux/features/baseQuery';
import {
  LoginType,
  RegisterType,
  ResetPasswordConfirmType,
  ResetPasswordType,
} from '@/app/types/auth/AuthType';
import { UserIdentityType, UserType } from '@/app/types/user/UserType';

const userApiWithTag = apiSlice.enhanceEndpoints({
  addTagTypes: ['User'],
});

export const userApi = userApiWithTag.injectEndpoints({
  endpoints: (builder) => ({
    getUsers: builder.query<UserType[], void>({
      query: () => '/users',
      providesTags: ['User'],
    }),
    getUser: builder.query<UserType, number>({
      query: (id) => `/users/${id}`,
      providesTags: ['User'],
    }),
    getUserIdentity: builder.query<UserIdentityType, void>({
      query: () => '/users/identity',
      providesTags: ['User'],
    }),
    logoutUser: builder.mutation<void, void>({
      query: () => ({ url: '/users/logout', method: 'POST' }),
      extraOptions: {
        maxRetries: 0,
      },
    }),
    loginUser: builder.mutation<UserIdentityType, Partial<LoginType>>({
      query: (body) => ({
        url: '/users/login',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['User'],
      extraOptions: {
        maxRetries: 1,
      },
    }),
    registerUser: builder.mutation<void, Partial<RegisterType>>({
      query: (body) => ({
        url: '/users/register',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['User'],
      extraOptions: {
        maxRetries: 1,
      },
    }),
    resetPassword: builder.mutation<void, ResetPasswordType>({
      query: (body) => ({
        url: '/users/forgot-password',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['User'],
      extraOptions: {
        maxRetries: 1,
      },
    }),
    resetPasswordConfirm: builder.mutation<
      void,
      Partial<ResetPasswordConfirmType>
    >({
      query: (body) => ({
        url: '/users/reset-password',
        method: 'POST',
        body,
      }),
      invalidatesTags: ['User'],
      extraOptions: {
        maxRetries: 1,
      },
    }),
    updateUser: builder.mutation<void, { body: Partial<FormData> }>({
      query: ({ body }) => ({
        url: `/users/edit`,
        method: 'PUT',
        body,
      }),
      invalidatesTags: ['User'],
      extraOptions: {
        maxRetries: 1,
      },
    }),
    deleteUser: builder.mutation<void, number>({
      query: (id) => ({
        url: `/users/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['User'],
      extraOptions: {
        maxRetries: 1,
      },
    }),
  }),
});

export const {
  useGetUserQuery,
  useGetUsersQuery,
  useLazyGetUserQuery,
  useLazyGetUsersQuery,
  useGetUserIdentityQuery,
  useLazyGetUserIdentityQuery,
  useLoginUserMutation,
  useLogoutUserMutation,
  useRegisterUserMutation,
  useResetPasswordMutation,
  useResetPasswordConfirmMutation,
  useUpdateUserMutation,
  useDeleteUserMutation,
} = userApi;
