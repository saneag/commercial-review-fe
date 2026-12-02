'use client';

import { Card, CardContent } from '@/app/components/ui/card';
import MyBusiness from '@/app/components/userPage/myBusiness/MyBusiness';
import MyComments from '@/app/components/userPage/myComments/MyComments';
import ChangePasswordForm from '@/app/components/userPage/userProfile/ChangePasswordForm';
import UserProfileForm from '@/app/components/userPage/userProfile/userProfileForm';

export default function UserProfilePage() {
  return (
    <div className='my-5 flex flex-col gap-10 pb-10 lg:flex-row lg:items-start'>
      <div className='w-full lg:sticky lg:top-5 lg:w-4/12 lg:max-w-[350px]'>
        <Card className='shadow-md'>
          <CardContent className='p-6'>
            <UserProfileForm />
          </CardContent>
        </Card>
        <Card className='mt-6 shadow-md'>
          <CardContent className='p-6'>
            <ChangePasswordForm />
          </CardContent>
        </Card>
      </div>
      <div className='w-full flex-1 space-y-10'>
        <MyBusiness />
        <MyComments />
      </div>
    </div>
  );
}
