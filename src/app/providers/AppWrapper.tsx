'use client';

import { ReactNode, useEffect } from 'react';

import { Toaster } from '@/app/components/ui/toaster';
import {
  resetUserOnLogout,
  setSession,
} from '@/app/redux/features/slices/userSlice';
import { useLazyGetUserIdentityQuery } from '@/app/redux/features/userApi/userApi';
import { useAppDispatch } from '@/app/redux/store';

export default function AppWrapper({ children }: { children: ReactNode }) {
  const dispatch = useAppDispatch();
  const [getIdentity] = useLazyGetUserIdentityQuery();

  useEffect(() => {
    // The session cookie is verified in the background while the page renders.
    getIdentity()
      .unwrap()
      .then((identity) => dispatch(setSession(identity)))
      .catch(() => dispatch(resetUserOnLogout()));
  }, [dispatch, getIdentity]);

  return (
    <>
      <Toaster />
      {children}
    </>
  );
}
