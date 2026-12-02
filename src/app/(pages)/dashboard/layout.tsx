'use client';

import { ReactNode } from 'react';

import Sidebar from '@/app/components/adminDashboard/sidebar/Sidebar';
import { dashboardRoles } from '@/app/constants/routes';
import RoleGuard from '@/app/providers/RoleGuard';

function Layout({ children }: { children: ReactNode }) {
  return (
    <div className='flex bg-gray-100'>
      <Sidebar />
      <div className='container flex-1'>{children}</div>
    </div>
  );
}

export default RoleGuard(Layout, dashboardRoles.all);
