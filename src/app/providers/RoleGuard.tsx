'use client';

import { useEffect } from 'react';

import { useRouter } from 'next/navigation';

import NotAuthComponent from '@/app/components/auth/components/NotAuthComponent';
import { useAppSelector } from '@/app/redux/store';
import { UserRoleEnum } from '@/app/types/enums/UserRoleEnum';

export default function RoleGuard(
  Component: any,
  allowedRoles: UserRoleEnum[]
) {
  return function RoleGuardWrapper(props: any) {
    const router = useRouter();
    const authStatus = useAppSelector((state) => state.user.authStatus);
    const role = useAppSelector((state) => state.user.role);

    const isAllowed = allowedRoles.includes(role);

    useEffect(() => {
      if (authStatus === 'authenticated' && !isAllowed) {
        router.replace('/');
      }
    }, [authStatus, isAllowed, router]);

    if (authStatus === 'loading') {
      return null;
    }

    if (authStatus !== 'authenticated') {
      return <NotAuthComponent />;
    }

    return isAllowed ? <Component {...props} /> : null;
  };
}
