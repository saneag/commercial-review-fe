import { UserRoleEnum } from '@/app/types/enums/UserRoleEnum';

export interface BaseUserType {
  firstName: string;
  lastName: string;
  email: string;
}

export interface UserType extends BaseUserType {
  id: number;
  avatarPath: string;
}

export interface UserIdentityType extends UserType {
  role: UserRoleEnum;
}

export interface UserUpdateType extends BaseUserType {
  avatar: File | null;
}
