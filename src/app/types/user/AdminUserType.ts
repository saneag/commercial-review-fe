import { UserRoleEnum } from '@/app/types/enums/UserRoleEnum';

export interface AdminUserType {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  role: UserRoleEnum;
  isBanned: boolean;
  banReason: string | null;
  createdDate: string;
}

export interface AdminUserQueryParams {
  pageNumber: number;
  pageSize: number;
  search?: string;
  role?: UserRoleEnum;
  isBanned?: boolean;
}
