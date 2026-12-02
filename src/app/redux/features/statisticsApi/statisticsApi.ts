import { apiSlice } from '@/app/redux/features/baseQuery';
import { StatisticsType } from '@/app/types/statistics/StatisticsType';

const statisticsApiWithTag = apiSlice.enhanceEndpoints({
  addTagTypes: ['Statistics'],
});

export const statisticsApi = statisticsApiWithTag.injectEndpoints({
  endpoints: (builder) => ({
    getStatistics: builder.query<StatisticsType, void>({
      query: () => '/statistics',
      providesTags: ['Statistics'],
      extraOptions: { maxRetries: 1 },
    }),
  }),
});

export const { useGetStatisticsQuery } = statisticsApi;
