import { apiSlice } from '@/app/redux/features/baseQuery';
import {
  ChangePasswordType,
  LoginType,
  RegisterType,
  ResetPasswordConfirmType,
  ResetPasswordType,
} from '@/app/types/auth/AuthType';
import { PublicUserType, UserIdentityType } from '@/app/types/user/UserType';

const userApiWithTag = apiSlice.enhanceEndpoints({
  addTagTypes: ['User'],
});

export const userApi = userApiWithTag.injectEndpoints({
  endpoints: (builder) => ({
    getUsers: builder.query<PublicUserType[], void>({
      query: () => '/users',
      providesTags: ['User'],
    }),
    getUser: builder.query<PublicUserType, number>({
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
    verifyResetCode: builder.query<void, { email: string; code: string }>({
      query: ({ email, code }) => ({
        url: '/users/verify-reset-code',
        params: { email, code },
      }),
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
    changePassword: builder.mutation<{ message: string }, ChangePasswordType>({
      query: (body) => ({
        url: '/users/change-password',
        method: 'POST',
        body,
      }),
      extraOptions: {
        maxRetries: 0,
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
  useLazyVerifyResetCodeQuery,
  useResetPasswordConfirmMutation,
  useUpdateUserMutation,
  useChangePasswordMutation,
  useDeleteUserMutation,
} = userApi;
