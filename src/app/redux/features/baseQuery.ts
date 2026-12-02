import { createApi, fetchBaseQuery, retry } from '@reduxjs/toolkit/query/react';
import qs from 'qs';

import {
  resetUserOnLogout,
  setSession,
} from '@/app/redux/features/slices/userSlice';
import { showToastError } from '@/app/utils/showToastMessage';

// Auth tokens are HttpOnly cookies, sent automatically with same-origin requests.
const baseQuery = fetchBaseQuery({
  baseUrl: process.env.NEXT_PUBLIC_API_URL,
  credentials: 'include',
  paramsSerializer: (params) => qs.stringify(params, { arrayFormat: 'repeat' }),
});

const AUTH_ENDPOINTS = [
  '/users/login',
  '/users/logout',
  '/users/refresh-token',
];

type RefreshOutcome = 'refreshed' | 'rejected' | 'unreachable';

// Refresh tokens are single-use, so concurrent 401s must share one refresh call.
let refreshPromise: Promise<RefreshOutcome> | null = null;

const refreshSession = (api: any, extraOptions: any) => {
  if (!refreshPromise) {
    refreshPromise = (async (): Promise<RefreshOutcome> => {
      const refreshResult: any = await baseQuery(
        { url: '/users/refresh-token', method: 'POST' },
        api,
        extraOptions
      );

      if (refreshResult.data) {
        api.dispatch(setSession(refreshResult.data));

        return 'refreshed';
      }

      return refreshResult.error?.status === 'FETCH_ERROR'
        ? 'unreachable'
        : 'rejected';
    })().finally(() => {
      refreshPromise = null;
    });
  }

  return refreshPromise;
};

const baseQueryWithReAuth = async (args: any, api: any, extraOptions: any) => {
  let result = await baseQuery(args, api, extraOptions);

  const url = typeof args === 'string' ? args : args.url;

  if (result.error?.status === 401 && !AUTH_ENDPOINTS.includes(url)) {
    const outcome = await refreshSession(api, extraOptions);

    if (outcome !== 'unreachable') {
      // After a rejected refresh another tab may have rotated the cookies, so retry once.
      result = await baseQuery(args, api, extraOptions);

      if (outcome === 'rejected' && result.error?.status === 401) {
        api.dispatch(resetUserOnLogout());
      }
    }
  }

  if (result.error?.status === 429) {
    showToastError('Too many attempts. Please wait a moment and try again.');
  }

  // Client errors (401, 403, 404...) won't change on retry; only retry network/5xx failures.
  if (
    result.error &&
    typeof result.error.status === 'number' &&
    result.error.status < 500
  ) {
    retry.fail(result.error);
  }

  return result;
};

export const apiSlice = createApi({
  baseQuery: retry(baseQueryWithReAuth, { maxRetries: 3 }),
  endpoints: (builder) => ({}),
});
