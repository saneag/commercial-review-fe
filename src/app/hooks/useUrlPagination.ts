import { useEffect, useState } from 'react';

import { useSearchParams } from 'next/navigation';

import {
  resetPagination,
  setPage,
} from '@/app/redux/features/slices/paginationSlice';
import { useAppDispatch, useAppSelector } from '@/app/redux/store';

// Syncs the ?pageIndex URL param into the shared pagination store used by ListPagination.
export const useUrlPagination = (pageSize: number) => {
  const dispatch = useAppDispatch();
  const searchParams = useSearchParams();
  const page = useAppSelector((state) => state.pagination);
  const [isPageReady, setIsPageReady] = useState(false);

  const pageIndex = Number(searchParams.get('pageIndex')) || 1;

  useEffect(() => {
    dispatch(setPage({ pageIndex, pageSize }));
    setIsPageReady(true);
  }, [dispatch, pageIndex, pageSize]);

  useEffect(() => {
    return () => {
      dispatch(resetPagination());
    };
  }, [dispatch]);

  return { page, isPageReady };
};
