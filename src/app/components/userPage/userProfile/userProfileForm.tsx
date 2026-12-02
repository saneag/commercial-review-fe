'use client';

import { useEffect, useState } from 'react';
import { FormProvider, useForm } from 'react-hook-form';

import { zodResolver } from '@hookform/resolvers/zod';

import ImageDropzoneFormField from '@/app/components/formFields/ImageDropzoneFormField';
import InputFormField from '@/app/components/formFields/InputFormField';
import TimeoutGuard from '@/app/components/TimeoutGuard';
import { Button } from '@/app/components/ui/button';
import { Form } from '@/app/components/ui/form';
import { Input } from '@/app/components/ui/input';
import { Label } from '@/app/components/ui/label';
import { useIsTimedOut } from '@/app/hooks/useIsTimedOut';
import { useUpdateUserMutation } from '@/app/redux/features/userApi/userApi';
import { useAppSelector } from '@/app/redux/store';
import { UserFormSchemaState } from '@/app/types/user/UserSchemaType';
import { userFormSchema } from '@/app/utils/formValidations/userFormSchema';

export default function UserProfileForm() {
  const [updateUser, { isLoading }] = useUpdateUserMutation();
  const user = useAppSelector((state) => state.user.user);

  const [isEdit, setIsEdit] = useState(false);
  const { isTimedOut } = useIsTimedOut();

  const form = useForm<UserFormSchemaState>({
    defaultValues: {
      firstName: '',
      lastName: '',
      avatar: null,
    },
    mode: 'onChange',
    resolver: zodResolver(userFormSchema),
  });

  useEffect(() => {
    if (user) {
      form.reset({
        firstName: user.firstName,
        lastName: user.lastName,
        avatar: user.avatarPath,
      });
    }
  }, [user, form]);

  const onSubmit = async (data: UserFormSchemaState) => {
    try {
      const formData = new FormData();
      formData.append('firstName', data.firstName);
      formData.append('lastName', data.lastName);
      formData.append('avatar', data.avatar ?? '');

      await updateUser({
        body: formData,
      }).unwrap();

      setIsEdit(false);
    } catch (error) {
      form.reset({
        firstName: user?.firstName ?? '',
        lastName: user?.lastName ?? '',
        avatar: user?.avatarPath ?? '',
      });
    }
  };

  return (
    <FormProvider {...form}>
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className='flex flex-col items-center gap-4'
        >
          <div className='flex w-full flex-col items-center gap-10'>
            <ImageDropzoneFormField
              label='avatar'
              ariaLabel='Change profile picture'
              isDisabled={!isEdit || isTimedOut}
            />
            <div className='w-full max-w-[300px] space-y-4'>
              <InputFormField
                label='firstName'
                displayLabel='First Name'
                isRequired
                isDisabled={!isEdit}
              />
              <InputFormField
                label='lastName'
                displayLabel='Last Name'
                isRequired
                isDisabled={!isEdit}
              />
              <div className='space-y-2'>
                <Label htmlFor='email' className='text-lg text-gray-500'>
                  Email
                </Label>
                <Input
                  id='email'
                  value={user?.email ?? ''}
                  readOnly
                  disabled
                  className='w-full nm-flat-white-sm'
                />
              </div>
            </div>
          </div>
          <div className='space-x-2'>
            {isEdit ? (
              <>
                <TimeoutGuard>
                  <Button
                    className='bg-[#1db354] hover:bg-[#189a47]'
                    type='submit'
                    key='submit'
                    disabled={isLoading || isTimedOut}
                  >
                    Save
                  </Button>
                </TimeoutGuard>
                <Button
                  type='button'
                  variant='destructive'
                  key='cancel'
                  onClick={() => {
                    setIsEdit(false);
                    form.reset();
                  }}
                >
                  Cancel
                </Button>
              </>
            ) : (
              <TimeoutGuard>
                <Button
                  className='bg-blue-500 hover:bg-blue-600'
                  type='button'
                  key='edit'
                  disabled={isTimedOut}
                  onClick={() => setIsEdit(true)}
                >
                  Edit
                </Button>
              </TimeoutGuard>
            )}
          </div>
        </form>
      </Form>
    </FormProvider>
  );
}
