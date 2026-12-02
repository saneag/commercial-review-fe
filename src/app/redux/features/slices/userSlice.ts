import { createSlice, PayloadAction } from '@reduxjs/toolkit';

import { UserRoleEnum } from '@/app/types/enums/UserRoleEnum';
import { UserIdentityType, UserType } from '@/app/types/user/UserType';

export type AuthStatus = 'loading' | 'authenticated' | 'anonymous';

interface UserState {
  user: UserType | null;
  isAuth: boolean;
  role: UserRoleEnum;
  authStatus: AuthStatus;
}

const initialState: UserState = {
  user: null,
  isAuth: false,
  role: UserRoleEnum.GUEST,
  authStatus: 'loading',
};

// Tokens live in HttpOnly cookies, so the client only keeps the user profile and role.
export const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setSession: (state, action: PayloadAction<UserIdentityType>) => {
      const { role, ...user } = action.payload;

      state.user = user;
      state.role = role;
      state.isAuth = true;
      state.authStatus = 'authenticated';
    },
    setUserAfterUpdate: (
      state,
      action: PayloadAction<{ user: Omit<UserType, 'userId'> }>
    ) => {
      if (state.user) {
        const user = action.payload.user;
        state.user.firstName = user.firstName;
        state.user.lastName = user.lastName;
        state.user.email = user.email;
        state.user.avatarPath = user.avatarPath;
      }
    },
    resetUserOnLogout: (state) => {
      state.user = null;
      state.role = UserRoleEnum.GUEST;
      state.isAuth = false;
      state.authStatus = 'anonymous';
    },
  },
});

export const { setSession, setUserAfterUpdate, resetUserOnLogout } =
  userSlice.actions;

export default userSlice.reducer;
