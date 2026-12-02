'use client';

import { useEffect } from 'react';

import { useRouter } from 'next/navigation';

import { getDashboardLinks } from '@/app/constants/routes';
import { useAppSelector } from '@/app/redux/store';

export default function DashboardIndexPage() {
  const router = useRouter();
  const role = useAppSelector((state) => state.user.role);

  useEffect(() => {
    const [firstLink] = getDashboardLinks(role);

    if (firstLink) {
      router.replace(firstLink.path);
    }
  }, [role, router]);

  return null;
}
