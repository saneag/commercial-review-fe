import { ReactNode } from 'react';

import { UserRoleEnum } from '@/app/types/enums/UserRoleEnum';

export interface LinkType {
  label: string;
  path: string;
  icon?: ReactNode;
  roles?: UserRoleEnum[];
}
