export enum UserRoleEnum {
  // Client-only value for anonymous visitors, never sent to the API.
  GUEST = -1,
  USER = 0,
  ADMIN = 1,
  SUPER_ADMIN = 2,
  BUSINESSMAN = 3,
}

export const userRoleToText = (role: UserRoleEnum) => {
  switch (role) {
    case UserRoleEnum.USER:
      return 'Viewer';
    case UserRoleEnum.BUSINESSMAN:
      return 'Businessman';
    case UserRoleEnum.ADMIN:
      return 'Admin';
    case UserRoleEnum.SUPER_ADMIN:
      return 'Super admin';
    default:
      return 'Guest';
  }
};
