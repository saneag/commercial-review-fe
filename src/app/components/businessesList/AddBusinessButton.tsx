import { Plus } from 'lucide-react';
import Link from 'next/link';

import { Button } from '@/app/components/ui/button';
import { useAppSelector } from '@/app/redux/store';
import { canCreateBusiness } from '@/app/utils/permissions';

export default function AddBusinessButton() {
  const isAuth = useAppSelector((state) => state.user.isAuth);
  const role = useAppSelector((state) => state.user.role);

  if (isAuth && !canCreateBusiness(role)) return null;

  return (
    <Link href={isAuth ? '/dashboard/businesses/create' : '/auth/login'}>
      <Button className='gap-2 bg-[#1db354] hover:bg-[#189a47]'>
        <Plus size={18} />
        <span>Add business</span>
      </Button>
    </Link>
  );
}
