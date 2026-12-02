import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { getDashboardLinks } from '@/app/constants/routes';
import { useGetBusinessRequestsQuery } from '@/app/redux/features/businessApi/businessApi';
import { useGetOpenReportsCountQuery } from '@/app/redux/features/reportApi/reportApi';
import { useAppSelector } from '@/app/redux/store';
import { isAdminOrAbove } from '@/app/utils/permissions';

interface SidebarLinkProps {
  setIsSidebarOpen: (value: boolean) => void;
  includeLabel?: boolean;
}

export default function SidebarLinks({
  setIsSidebarOpen,
  includeLabel = true,
}: SidebarLinkProps) {
  const pathname = usePathname();
  const role = useAppSelector((state) => state.user.role);
  const canModerate = isAdminOrAbove(role);
  const { data: requests } = useGetBusinessRequestsQuery(
    { pageNumber: 1, pageSize: 1 },
    { pollingInterval: 30000, skip: !canModerate }
  );
  const { data: openReports = 0 } = useGetOpenReportsCountQuery(undefined, {
    pollingInterval: 30000,
    skip: !canModerate,
  });
  const pendingCount = requests?.totalCount ?? 0;

  return (
    <ul className='space-y-3'>
      {getDashboardLinks(role).map((link) => (
        <li key={link.label}>
          <Link
            href={pathname !== link.path ? link.path : ''}
            className={`flex items-center gap-2 whitespace-nowrap rounded-md 
            p-1 hover:bg-gray-100 ${
              pathname === link.path ? 'bg-gray-100' : 'text-gray-500'
            } ${includeLabel ? '' : 'justify-center'}`}
            onClick={() => setIsSidebarOpen(false)}
          >
            {link?.icon}
            {includeLabel && <span>{link.label}</span>}
            {link.path === '/dashboard/requests' && pendingCount > 0 && (
              <span className='rounded-full bg-amber-500 px-1.5 text-xs font-semibold text-white'>
                {pendingCount}
              </span>
            )}
            {link.path === '/dashboard/reports' && openReports > 0 && (
              <span className='rounded-full bg-amber-500 px-1.5 text-xs font-semibold text-white'>
                {openReports}
              </span>
            )}
          </Link>
        </li>
      ))}
    </ul>
  );
}
