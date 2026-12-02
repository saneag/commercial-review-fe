import { UserRoleEnum } from '@/app/types/enums/UserRoleEnum';

export const isAdminOrAbove = (role: UserRoleEnum) =>
  role === UserRoleEnum.ADMIN || role === UserRoleEnum.SUPER_ADMIN;

export const isSuperAdmin = (role: UserRoleEnum) =>
  role === UserRoleEnum.SUPER_ADMIN;

export const canAccessDashboard = (role: UserRoleEnum) =>
  role === UserRoleEnum.BUSINESSMAN || isAdminOrAbove(role);

export const canCreateBusiness = (role: UserRoleEnum) =>
  role === UserRoleEnum.BUSINESSMAN || role === UserRoleEnum.SUPER_ADMIN;
