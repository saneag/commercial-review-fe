import {
  isRejectedWithValue,
  Middleware,
  MiddlewareAPI,
} from '@reduxjs/toolkit';

import { showToastError } from '@/app/utils/showToastMessage';

export const rtkQueryErrorLogger: Middleware =
  (api: MiddlewareAPI) => (next) => (action: any) => {
    if (isRejectedWithValue(action)) {
      // The background session check is expected to 401 for anonymous visitors.
      if (action.meta?.arg?.endpointName === 'getUserIdentity') {
        return next(action);
      }

      // These calls show their own, more specific messages.
      if (
        action.meta?.arg?.endpointName === 'createReport' ||
        (action.meta?.arg?.endpointName === 'loginUser' &&
          action.payload.status === 403)
      ) {
        return next(action);
      }

      if (typeof action.payload.data === 'string') {
        showToastError(action.payload.data);
      } else if (typeof action.payload.data === 'object') {
        if (action.payload.status === 500) {
          showToastError('Something went wrong');
        } else {
          if (action.payload.status === 401) {
            showToastError('Please login first');
          } else if (action.payload.status !== 404) {
            showToastError(action.payload.data.errors);
          }
        }
      } else if (action.payload.status === 401) {
        showToastError('Please login first');
      }
    }

    return next(action);
  };
