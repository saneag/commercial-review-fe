'use client';

import { Suspense } from 'react';

import { Loader2 } from 'lucide-react';
import { useRouter, useSearchParams } from 'next/navigation';

import AuthForm from '@/app/components/auth/components/AuthForm';
import OtpInputField from '@/app/components/OtpInputField';
import { useResetPasswordConfirmMutation } from '@/app/redux/features/userApi/userApi';
import { AuthFormSchemaState } from '@/app/types/auth/AuthSchemaType';
import { ResetPasswordConfirmType } from '@/app/types/auth/AuthType';
import { ResetPasswordConfirmFieldType } from '@/app/types/auth/FormFieldsType';
import { resetPasswordConfirmFormSchema } from '@/app/utils/formValidations/authFormSchema';
import { showToastSuccess } from '@/app/utils/showToastMessage';

function ResetPasswordConfirmForm() {
  const router = useRouter();
  const email = useSearchParams().get('email') ?? '';
  const [resetPasswordConfirm, { isLoading }] =
    useResetPasswordConfirmMutation();

  const defaultValues: ResetPasswordConfirmType = {
    email,
    password: '',
    confirmPassword: '',
    resetPasswordCode: '',
  };

  const resetPasswordConfirmFields: ResetPasswordConfirmFieldType[] = [
    {
      label: 'email',
      displayLabel: 'Email',
    },
    {
      label: 'password',
      displayLabel: 'Password',
      type: 'password',
    },
    {
      label: 'confirmPassword',
      displayLabel: 'Confirm Password',
      type: 'password',
    },
  ];

  const onSubmit = async (data: AuthFormSchemaState) => {
    try {
      await resetPasswordConfirm({ ...data }).unwrap();
      showToastSuccess('Password updated. You can now log in.');
      router.push('/auth/login');
    } catch (error) {}
  };

  return (
    <div className='flex-center w-full max-md:pb-20'>
      <AuthForm
        defaultValues={defaultValues}
        authSchema={resetPasswordConfirmFormSchema}
        inputFields={resetPasswordConfirmFields}
        onSubmit={onSubmit}
        buttonLabel={isLoading ? <Loader2 className='animate-spin' /> : 'Reset'}
        formTitle='Reset Password'
        isArrowBack={true}
        isLoading={isLoading}
      >
        <OtpInputField name='resetPasswordCode' />
      </AuthForm>
    </div>
  );
}

export default function ResetPasswordConfirm() {
  return (
    <Suspense>
      <ResetPasswordConfirmForm />
    </Suspense>
  );
}
