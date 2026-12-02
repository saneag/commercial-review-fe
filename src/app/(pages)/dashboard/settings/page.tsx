'use client';

import UnderConstruction from '@/app/components/UnderConstruction';
import { dashboardRoles } from '@/app/constants/routes';
import RoleGuard from '@/app/providers/RoleGuard';

function DashboardSettings() {
  return (
    <div>
      <UnderConstruction className='h-screen' />
    </div>
  );
}

export default RoleGuard(DashboardSettings, dashboardRoles.settings);
