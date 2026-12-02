import { UserRoleEnum } from '@/app/types/enums/UserRoleEnum';
import { UserTimeoutType } from '@/app/types/user/UserType';

export interface AdminUserType {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  role: UserRoleEnum;
  isBanned: boolean;
  banReason: string | null;
  timeout: UserTimeoutType | null;
  createdDate: string;
}

export interface AdminUserQueryParams {
  pageNumber: number;
  pageSize: number;
  search?: string;
  role?: UserRoleEnum;
  isBanned?: boolean;
}
