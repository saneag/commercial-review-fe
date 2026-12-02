'use client';

import { ReactNode } from 'react';

import Header from '@/app/components/header/Header';
import TimeoutBanner from '@/app/components/TimeoutBanner';
import UserNavigation from '@/app/components/UserNavigation';
import NotAuthPageGuard from '@/app/providers/NotAuthPageGuard';

function Layout({ children }: { children: ReactNode }) {
  return (
    <div className='flex min-h-screen'>
      <div className='flex-1 bg-gray-100'>
        <Header />
        <TimeoutBanner />
        <div className='container my-10'>{children}</div>
        <div className='hidden'>
          <UserNavigation />
        </div>
      </div>
    </div>
  );
}

export default NotAuthPageGuard(Layout);
