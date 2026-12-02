'use client';

import { Loader2 } from 'lucide-react';
import { useRouter } from 'next/navigation';

import AuthForm from '@/app/components/auth/components/AuthForm';
import { useRegisterUserMutation } from '@/app/redux/features/userApi/userApi';
import { AuthFormSchemaState } from '@/app/types/auth/AuthSchemaType';
import { RegisterType } from '@/app/types/auth/AuthType';
import { RegisterFieldType } from '@/app/types/auth/FormFieldsType';
import { registerFormSchema } from '@/app/utils/formValidations/authFormSchema';
import { showToastSuccess } from '@/app/utils/showToastMessage';
import { splitFullName } from '@/app/utils/splitFullName';

export default function SignUpPage() {
  const router = useRouter();
  const [registerUser, { isLoading, isError }] = useRegisterUserMutation();

  const defaultValues: RegisterType = {
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  };

  const registerFields: RegisterFieldType[] = [
    {
      label: 'name',
      displayLabel: 'Name',
      isRequired: true,
    },
    {
      label: 'email',
      displayLabel: 'Email',
      isRequired: true,
    },
    {
      label: 'password',
      displayLabel: 'Password',
      type: 'password',
      isRequired: true,
    },
    {
      label: 'confirmPassword',
      displayLabel: 'Confirm Password',
      type: 'password',
      isRequired: true,
    },
  ];

  const onSubmit = async (data: AuthFormSchemaState) => {
    try {
      const { name, ...rest } = data as RegisterType;
      const response: any = await registerUser({
        ...rest,
        ...splitFullName(name),
      });
      if (response.error) {
        return;
      }
      showToastSuccess('User registered successfully');
      router.replace('/auth/login');
    } catch (error) {}
  };

  return (
    <AuthForm
      defaultValues={defaultValues}
      authSchema={registerFormSchema}
      inputFields={registerFields}
      onSubmit={onSubmit}
      buttonLabel={
        isLoading ? <Loader2 className='animate-spin' /> : 'Register'
      }
      formTitle='Register'
      isArrowBack
      isLoading={isLoading}
    />
  );
}
