import { apiSlice } from '@/app/redux/features/baseQuery';
import { AddressSuggestionType } from '@/app/types/geocoding/AddressSuggestionType';

export const geocodingApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    searchAddresses: builder.query<AddressSuggestionType[], string>({
      query: (q) => ({ url: '/geocoding/search', params: { q } }),
      keepUnusedDataFor: 300,
      extraOptions: { maxRetries: 0 },
    }),
  }),
});

export const { useLazySearchAddressesQuery } = geocodingApi;
