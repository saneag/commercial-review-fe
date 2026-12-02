'use client';

import { useState } from 'react';

import { Loader2 } from 'lucide-react';
import { useRouter } from 'next/navigation';

import AuthForm from '@/app/components/auth/components/AuthForm';
import { useRegisterUserMutation } from '@/app/redux/features/userApi/userApi';
import { AuthFormSchemaState } from '@/app/types/auth/AuthSchemaType';
import { RegisterType } from '@/app/types/auth/AuthType';
import { RegisterFieldType } from '@/app/types/auth/FormFieldsType';
import { AccountTypeEnum } from '@/app/types/enums/AccountTypeEnum';
import { registerFormSchema } from '@/app/utils/formValidations/authFormSchema';
import { showToastSuccess } from '@/app/utils/showToastMessage';
import { splitFullName } from '@/app/utils/splitFullName';

const accountTabs = [
  { label: 'Personal account', value: AccountTypeEnum.Viewer },
  { label: 'Business account', value: AccountTypeEnum.Businessman },
];

export default function SignUpPage() {
  const router = useRouter();
  const [accountType, setAccountType] = useState(AccountTypeEnum.Viewer);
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
        accountType,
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
      header={
        <div
          role='tablist'
          className='grid grid-cols-2 rounded-md bg-gray-100 p-1'
        >
          {accountTabs.map((tab) => (
            <button
              key={tab.value}
              type='button'
              role='tab'
              aria-selected={accountType === tab.value}
              className={`rounded-sm px-3 py-1.5 text-sm font-medium transition-colors ${
                accountType === tab.value
                  ? 'bg-white shadow-sm'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
              onClick={() => setAccountType(tab.value)}
            >
              {tab.label}
            </button>
          ))}
        </div>
      }
      isArrowBack
      isLoading={isLoading}
    />
  );
}
