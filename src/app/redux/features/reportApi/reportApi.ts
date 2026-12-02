import { apiSlice } from '@/app/redux/features/baseQuery';
import {
  ReportCreateType,
  ReportQueryParams,
  ReportResolveActionEnum,
  ReportType,
} from '@/app/types/report/ReportType';
import { ResponseType } from '@/app/types/ResponseType';

const reportApiWithTag = apiSlice.enhanceEndpoints({
  addTagTypes: [
    'Reports',
    'OpenReportsCount',
    'Business',
    'Businesses',
    'Reviews',
    'Review',
    'Comments',
    'Comment',
    'AdminUsers',
  ],
});

export const reportApi = reportApiWithTag.injectEndpoints({
  endpoints: (builder) => ({
    createReport: builder.mutation<void, ReportCreateType>({
      query: (body) => ({ url: '/reports', method: 'POST', body }),
      invalidatesTags: (result, error) =>
        error ? [] : ['Reports', 'OpenReportsCount'],
      extraOptions: { maxRetries: 0 },
    }),
    getReports: builder.query<ResponseType<ReportType>, ReportQueryParams>({
      query: (params) => ({ url: '/reports', params }),
      providesTags: ['Reports'],
    }),
    getOpenReportsCount: builder.query<number, void>({
      query: () => '/reports/open-count',
      providesTags: ['OpenReportsCount'],
      extraOptions: { maxRetries: 0 },
    }),
    dismissReport: builder.mutation<void, number>({
      query: (id) => ({ url: `/reports/${id}/dismiss`, method: 'POST' }),
      invalidatesTags: ['Reports', 'OpenReportsCount'],
      extraOptions: { maxRetries: 0 },
    }),
    resolveReport: builder.mutation<
      void,
      {
        id: number;
        action: ReportResolveActionEnum;
        banReason?: string;
        durationHours?: number | null;
      }
    >({
      query: ({ id, ...body }) => ({
        url: `/reports/${id}/resolve`,
        method: 'POST',
        body,
      }),
      invalidatesTags: (result, error) =>
        error
          ? []
          : [
              'Reports',
              'OpenReportsCount',
              'Business',
              'Businesses',
              'Reviews',
              'Review',
              'Comments',
              'Comment',
              'AdminUsers',
            ],
      extraOptions: { maxRetries: 0 },
    }),
  }),
});

export const {
  useCreateReportMutation,
  useGetReportsQuery,
  useGetOpenReportsCountQuery,
  useDismissReportMutation,
  useResolveReportMutation,
} = reportApi;
