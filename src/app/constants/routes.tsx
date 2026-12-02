import {
  BarChart3,
  Building,
  ClipboardCheck,
  FileClock,
  Flag,
  Settings,
  Users,
} from 'lucide-react';

import { UserRoleEnum } from '@/app/types/enums/UserRoleEnum';
import { LinkType } from '@/app/types/LinkType';

export const publicLinks: LinkType[] = [];
export const privateLinks: LinkType[] = [];

const { BUSINESSMAN, ADMIN, SUPER_ADMIN } = UserRoleEnum;

export const dashboardRoles = {
  statistics: [BUSINESSMAN, SUPER_ADMIN],
  businesses: [BUSINESSMAN, ADMIN, SUPER_ADMIN],
  requests: [ADMIN, SUPER_ADMIN],
  reports: [ADMIN, SUPER_ADMIN],
  users: [SUPER_ADMIN],
  settings: [BUSINESSMAN, ADMIN, SUPER_ADMIN],
  logs: [SUPER_ADMIN],
  all: [BUSINESSMAN, ADMIN, SUPER_ADMIN],
};

export const dashboardLinks: LinkType[] = [
  {
    label: 'Statistics',
    path: '/dashboard/statistics',
    icon: <BarChart3 size={20} />,
    roles: dashboardRoles.statistics,
  },
  {
    label: 'Businesses',
    path: '/dashboard/businesses',
    icon: <Building size={20} />,
    roles: dashboardRoles.businesses,
  },
  {
    label: 'Requests',
    path: '/dashboard/requests',
    icon: <ClipboardCheck size={20} />,
    roles: dashboardRoles.requests,
  },
  {
    label: 'Reports',
    path: '/dashboard/reports',
    icon: <Flag size={20} />,
    roles: dashboardRoles.reports,
  },
  {
    label: 'Users',
    path: '/dashboard/users',
    icon: <Users size={20} />,
    roles: dashboardRoles.users,
  },
  {
    label: 'Settings',
    path: '/dashboard/settings',
    icon: <Settings size={20} />,
    roles: dashboardRoles.settings,
  },
  {
    label: 'Logs',
    path: '/dashboard/logs',
    icon: <FileClock size={20} />,
    roles: dashboardRoles.logs,
  },
];

export const getDashboardLinks = (role: UserRoleEnum) =>
  dashboardLinks.filter((link) => link.roles?.includes(role));
