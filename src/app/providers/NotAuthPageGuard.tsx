'use client';
import NotAuthComponent from '@/app/components/auth/components/NotAuthComponent';
import { useAppSelector } from '@/app/redux/store';

export default function NotAuthPageGuard(Component: any) {
  return function RouteGuardWrapper(props: any) {
    const authStatus = useAppSelector((state) => state.user.authStatus);

    if (authStatus === 'loading') {
      return null;
    }

    if (authStatus === 'anonymous') {
      return <NotAuthComponent />;
    }

    return <Component {...props} />;
  };
}
