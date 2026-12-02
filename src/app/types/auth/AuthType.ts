import { AccountTypeEnum } from '@/app/types/enums/AccountTypeEnum';

export interface BaseAuthType {
  email: string;
  password: string;
}

export interface LoginType extends BaseAuthType {}

export interface RegisterType extends BaseAuthType {
  name: string;
  confirmPassword: string;
  accountType?: AccountTypeEnum;
}

export interface ResetPasswordType extends Omit<BaseAuthType, 'password'> {}

export interface ResetPasswordConfirmType extends BaseAuthType {
  confirmPassword: string;
  resetPasswordCode: string;
}

export interface ChangePasswordType {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}

export type AuthType =
  | LoginType
  | RegisterType
  | ResetPasswordType
  | ResetPasswordConfirmType;
