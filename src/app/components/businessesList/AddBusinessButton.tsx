import { Plus } from 'lucide-react';
import Link from 'next/link';

import { Button } from '@/app/components/ui/button';
import { useAppSelector } from '@/app/redux/store';

export default function AddBusinessButton() {
  const isAuth = useAppSelector((state) => state.user.isAuth);

  return (
    <Link href={isAuth ? '/profile/business/create' : '/auth/login'}>
      <Button className='gap-2 bg-[#1db354] hover:bg-[#189a47]'>
        <Plus size={18} />
        <span>Add business</span>
      </Button>
    </Link>
  );
}
