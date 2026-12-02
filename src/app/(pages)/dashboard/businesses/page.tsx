'use client';

import AllBusinessesView from '@/app/components/adminDashboard/businesses/AllBusinessesView';
import MyBusinessesView from '@/app/components/adminDashboard/businesses/MyBusinessesView';
import { dashboardRoles } from '@/app/constants/routes';
import RoleGuard from '@/app/providers/RoleGuard';
import { useAppSelector } from '@/app/redux/store';
import { isAdminOrAbove } from '@/app/utils/permissions';

function DashboardBusinesses() {
  const role = useAppSelector((state) => state.user.role);

  return (
    <div className='my-10'>
      {isAdminOrAbove(role) ? <AllBusinessesView /> : <MyBusinessesView />}
    </div>
  );
}

export default RoleGuard(DashboardBusinesses, dashboardRoles.businesses);
