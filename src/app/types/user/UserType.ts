import { UserRoleEnum } from '@/app/types/enums/UserRoleEnum';

export interface BaseUserType {
  firstName: string;
  lastName: string;
  email: string;
}

export interface PublicUserType {
  id: number;
  firstName: string;
  lastName: string;
  avatarPath: string;
}

export interface UserType extends BaseUserType, PublicUserType {}

export interface UserTimeoutType {
  until: string | null;
  reason: string;
}

export interface UserIdentityType extends UserType {
  role: UserRoleEnum;
  timeout: UserTimeoutType | null;
}

export interface UserUpdateType extends Omit<BaseUserType, 'email'> {
  avatar: File | null;
}
