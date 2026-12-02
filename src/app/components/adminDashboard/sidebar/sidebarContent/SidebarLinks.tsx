import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { adminLinksDashboard } from '@/app/constants/routes';
import { useGetBusinessRequestsQuery } from '@/app/redux/features/businessApi/businessApi';

interface SidebarLinkProps {
  setIsSidebarOpen: (value: boolean) => void;
  includeLabel?: boolean;
}

export default function SidebarLinks({
  setIsSidebarOpen,
  includeLabel = true,
}: SidebarLinkProps) {
  const pathname = usePathname();
  const { data: requests } = useGetBusinessRequestsQuery(
    { pageNumber: 1, pageSize: 1 },
    { pollingInterval: 30000 }
  );
  const pendingCount = requests?.totalCount ?? 0;

  return (
    <ul className='space-y-3'>
      {adminLinksDashboard.map((link) => (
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
          </Link>
        </li>
      ))}
    </ul>
  );
}
