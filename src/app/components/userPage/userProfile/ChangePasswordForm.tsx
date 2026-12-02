'use client';

import { FormProvider, useForm } from 'react-hook-form';

import { zodResolver } from '@hookform/resolvers/zod';
import z from 'zod';

import InputFormField from '@/app/components/formFields/InputFormField';
import TimeoutGuard from '@/app/components/TimeoutGuard';
import { Button } from '@/app/components/ui/button';
import { Form } from '@/app/components/ui/form';
import { useIsTimedOut } from '@/app/hooks/useIsTimedOut';
import { useChangePasswordMutation } from '@/app/redux/features/userApi/userApi';
import { changePasswordFormSchema } from '@/app/utils/formValidations/authFormSchema';
import { showToastError, showToastSuccess } from '@/app/utils/showToastMessage';

type ChangePasswordState = z.infer<typeof changePasswordFormSchema>;

const emptyValues: ChangePasswordState = {
  currentPassword: '',
  newPassword: '',
  confirmPassword: '',
};

const fieldNames = Object.keys(emptyValues);

export default function ChangePasswordForm() {
  const [changePassword, { isLoading }] = useChangePasswordMutation();
  const { isTimedOut } = useIsTimedOut();

  const form = useForm<ChangePasswordState>({
    defaultValues: emptyValues,
    mode: 'onChange',
    resolver: zodResolver(changePasswordFormSchema),
  });

  const onSubmit = async (data: ChangePasswordState) => {
    try {
      await changePassword(data).unwrap();

      form.reset(emptyValues);
      showToastSuccess('Password updated');
    } catch (error: any) {
      const errors = error?.data?.errors;

      if (error?.status === 400 && Array.isArray(errors)) {
        const unmatched: string[] = [];

        errors.forEach(
          (item: { propertyName?: string; errorMessage?: string }) => {
            const name = item.propertyName
              ? item.propertyName.charAt(0).toLowerCase() +
                item.propertyName.slice(1)
              : '';

            if (fieldNames.includes(name) && item.errorMessage) {
              form.setError(name as keyof ChangePasswordState, {
                message: item.errorMessage,
              });
            } else if (item.errorMessage) {
              unmatched.push(item.errorMessage);
            }
          }
        );

        if (unmatched.length > 0) {
          showToastError(unmatched.join(' '));
        }
      } else if (error?.status === 403) {
        showToastError('You are currently timed out and cannot do this.');
      } else if (error?.status !== 429) {
        showToastError('Failed to update password. Please try again.');
      }
    }
  };

  return (
    <FormProvider {...form}>
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit)}
          className='flex flex-col gap-4'
        >
          <h2 className='text-xl font-semibold'>Change password</h2>
          <InputFormField
            label='currentPassword'
            displayLabel='Current password'
            type='password'
            isRequired
          />
          <InputFormField
            label='newPassword'
            displayLabel='New password'
            type='password'
            isRequired
          />
          <InputFormField
            label='confirmPassword'
            displayLabel='Confirm new password'
            type='password'
            isRequired
          />
          <TimeoutGuard className='inline-flex self-center'>
            <Button
              className='bg-[#1db354] hover:bg-[#189a47]'
              type='submit'
              disabled={isLoading || isTimedOut}
            >
              {isLoading ? 'Updating...' : 'Update password'}
            </Button>
          </TimeoutGuard>
        </form>
      </Form>
    </FormProvider>
  );
}
