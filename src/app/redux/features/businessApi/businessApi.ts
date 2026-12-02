import { apiSlice } from '@/app/redux/features/baseQuery';
import {
  BusinessRequestType,
  BusinessType,
} from '@/app/types/business/BusinessType';
import { BusinessQueryParams } from '@/app/types/QueryParams';
import { ResponseType } from '@/app/types/ResponseType';

const businessApiWithTag = apiSlice.enhanceEndpoints({
  addTagTypes: [
    'Business',
    'Businesses',
    'BusinessRequests',
    'Notifications',
    'UnreadNotifications',
  ],
});

export const businessApi = businessApiWithTag.injectEndpoints({
  endpoints: (builder) => ({
    getBusinesses: builder.query<
      ResponseType<BusinessType>,
      BusinessQueryParams
    >({
      query: (params) => ({
        url: '/businesses',
        params: {
          ...params,
          maxGrade: 5,
        },
      }),
      providesTags: ['Businesses'],
    }),
    getBusiness: builder.query<BusinessType, number>({
      query: (id) => `/businesses/${id}`,
      providesTags: ['Business'],
    }),
    getMyBusinesses: builder.query<
      ResponseType<BusinessType>,
      { pageNumber: number; pageSize: number }
    >({
      query: (params) => ({ url: '/businesses/my', params }),
      providesTags: ['Business'],
      extraOptions: {
        maxRetries: 1,
      },
    }),
    createBusiness: builder.mutation<BusinessType, Partial<FormData>>({
      query: (body) => ({
        url: '/businesses',
        method: 'POST',
        body,
      }),
      invalidatesTags: (result, error) =>
        error ? [] : ['Businesses', 'Business', 'BusinessRequests'],
      extraOptions: {
        maxRetries: 0,
      },
    }),
    deleteBusiness: builder.mutation<void, number>({
      query: (businessId) => ({
        url: `/businesses/${businessId}`,
        method: 'DELETE',
      }),
      invalidatesTags: (result, error) =>
        error ? [] : ['Businesses', 'Business', 'BusinessRequests'],
      extraOptions: { maxRetries: 0 },
    }),
    getBusinessRequests: builder.query<
      ResponseType<BusinessRequestType>,
      { pageNumber: number; pageSize: number }
    >({
      query: (params) => ({ url: '/business-requests', params }),
      providesTags: ['BusinessRequests'],
    }),
    approveBusinessRequest: builder.mutation<void, number>({
      query: (businessId) => ({
        url: `/business-requests/${businessId}/approve`,
        method: 'POST',
      }),
      invalidatesTags: [
        'BusinessRequests',
        'Businesses',
        'UnreadNotifications',
      ],
      extraOptions: { maxRetries: 0 },
    }),
    rejectBusinessRequest: builder.mutation<
      void,
      { businessId: number; reason?: string }
    >({
      query: ({ businessId, reason }) => ({
        url: `/business-requests/${businessId}/reject`,
        method: 'POST',
        body: { reason: reason || null },
      }),
      invalidatesTags: ['BusinessRequests', 'UnreadNotifications'],
      extraOptions: { maxRetries: 0 },
    }),
    cancelBusinessRequest: builder.mutation<void, number>({
      query: (businessId) => ({
        url: `/business-requests/${businessId}`,
        method: 'DELETE',
      }),
      invalidatesTags: [
        'Business',
        'Businesses',
        'BusinessRequests',
        'Notifications',
        'UnreadNotifications',
      ],
      extraOptions: { maxRetries: 0 },
    }),
    updateBusiness: builder.mutation<
      BusinessType,
      { body: Partial<FormData>; businessId: number }
    >({
      query: ({ body, businessId }) => ({
        url: `/businesses/${businessId}/edit`,
        method: 'PUT',
        body,
      }),
      invalidatesTags: (result, error) =>
        error ? [] : ['Businesses', 'Business'],
      extraOptions: {
        maxRetries: 0,
      },
    }),
  }),
});

export const {
  useGetBusinessesQuery,
  useGetBusinessQuery,
  useGetMyBusinessesQuery,
  useCreateBusinessMutation,
  useGetBusinessRequestsQuery,
  useApproveBusinessRequestMutation,
  useRejectBusinessRequestMutation,
  useCancelBusinessRequestMutation,
  useDeleteBusinessMutation,
  useUpdateBusinessMutation,
} = businessApi;
