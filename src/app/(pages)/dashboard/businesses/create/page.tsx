'use client';

import CreateBusinessPage from '@/app/components/businessPages/CreateBusinessPage';
import RoleGuard from '@/app/providers/RoleGuard';
import { UserRoleEnum } from '@/app/types/enums/UserRoleEnum';

function DashboardCreateBusiness() {
  return <CreateBusinessPage redirectTo='/dashboard/businesses' />;
}

export default RoleGuard(DashboardCreateBusiness, [
  UserRoleEnum.BUSINESSMAN,
  UserRoleEnum.SUPER_ADMIN,
]);
