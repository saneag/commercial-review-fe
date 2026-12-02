'use client';

import { ReactNode, useEffect, useState } from 'react';
import { FormProvider, useForm } from 'react-hook-form';

import { zodResolver } from '@hookform/resolvers/zod';

import BusinessAddressFormField from '@/app/components/adminDashboard/businesses/businessesForm/BusinessAddressFormField';
import BusinessAddressInputManual from '@/app/components/adminDashboard/businesses/businessesForm/BusinessAddressInputManual';
import BusinessCategorySelect from '@/app/components/adminDashboard/businesses/businessesForm/BusinessCategorySelect';
import BusinessImageUpload from '@/app/components/adminDashboard/businesses/businessesForm/BusinessImageUpload';
import ImageDropzoneFormField from '@/app/components/formFields/ImageDropzoneFormField';
import InputFormField from '@/app/components/formFields/InputFormField';
import TextareaFormField from '@/app/components/formFields/TextareaFormField';
import TimeoutGuard from '@/app/components/TimeoutGuard';
import { Button } from '@/app/components/ui/button';
import { Form } from '@/app/components/ui/form';
import { useIsTimedOut } from '@/app/hooks/useIsTimedOut';
import {
  BusinessFormSchemaState,
  BusinessFormSchemaType,
} from '@/app/types/business/BusinessSchemaType';
import { BusinessCRUDType } from '@/app/types/business/BusinessType';
import { BusinessCRUDFieldType } from '@/app/types/business/FormFieldsType';
import { BusinessAddressInputEnum } from '@/app/types/enums/BusinessAddressInputEnum';

interface BusinessFormProps {
  defaultValues: BusinessCRUDType;
  resolver: BusinessFormSchemaType;
  onSubmit: (data: BusinessFormSchemaState) => Promise<void>;
  formFields: BusinessCRUDFieldType[];
  textFormFields?: BusinessCRUDFieldType[];
  children?: ReactNode;
  buttonLabel: string;
  buttonClassName?: string;
  isError?: boolean;
  isPending?: boolean;
}

export default function BusinessesForm({
  defaultValues,
  resolver,
  onSubmit,
  formFields,
  textFormFields,
  children,
  buttonLabel,
  buttonClassName,
  isError,
  isPending,
}: BusinessFormProps) {
  const form = useForm<BusinessFormSchemaState>({
    defaultValues,
    mode: 'onChange',
    resolver: zodResolver(resolver),
  });

  const [isLoading, setIsLoading] = useState(false);
  const { isTimedOut } = useIsTimedOut();

  const [businessAddressInputType, setBusinessAddressInputType] =
    useState<BusinessAddressInputEnum>(BusinessAddressInputEnum.AUTO);

  const handleInputTypeChange = (type: BusinessAddressInputEnum) => {
    setBusinessAddressInputType(type);
  };

  useEffect(() => {
    if (isPending) return;

    if (!isError && defaultValues) {
      form.reset(defaultValues);
      setIsLoading(false);
    }
  }, [defaultValues, form, isError, isPending]);

  return (
    <div className='w-full max-w-screen-xl rounded-xl px-5 py-5 nm-flat-white md:mx-5 md:px-10'>
      <p className='flex-x-center mb-2 text-xl text-gray-500'>{buttonLabel}</p>
      <FormProvider {...form}>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <fieldset disabled={isTimedOut} className='min-w-0 space-y-8'>
              <section className='space-y-4'>
                <h2 className='border-b pb-2 text-lg text-gray-600'>
                  Basic information
                </h2>
                <div className='flex flex-col items-center gap-6 md:flex-row md:items-start'>
                  <div className='w-40 shrink-0'>
                    <ImageDropzoneFormField
                      label='logo'
                      displayLabel='Main image'
                      ariaLabel='Change business logo'
                    />
                  </div>
                  <div className='w-full flex-1 space-y-4'>
                    {formFields.map((field) => (
                      <InputFormField
                        label={field.label}
                        displayLabel={field.displayLabel}
                        isRequired={field.isRequired}
                        key={field.label}
                        placeholder={field.placeholder}
                      />
                    ))}
                    <BusinessCategorySelect />
                  </div>
                </div>
                {textFormFields &&
                  textFormFields.map((field) => (
                    <TextareaFormField
                      label={field.label}
                      displayLabel={field.displayLabel}
                      isRequired={field.isRequired}
                      key={field.label}
                      placeholder={field.placeholder}
                      type={field.type}
                      textAreaClassName='nm-flat-white-sm'
                      isDisabled={field.isDisabled}
                    />
                  ))}
              </section>
              <section className='space-y-4'>
                <h2 className='border-b pb-2 text-lg text-gray-600'>
                  Location
                </h2>
                {businessAddressInputType === BusinessAddressInputEnum.AUTO ? (
                  <BusinessAddressFormField
                    businessAddressInputType={businessAddressInputType}
                    handleInputTypeChange={handleInputTypeChange}
                    setIsLoading={setIsLoading}
                    isLoading={isLoading}
                  />
                ) : (
                  <BusinessAddressInputManual
                    businessAddressInputType={businessAddressInputType}
                    handleInputTypeChange={handleInputTypeChange}
                  />
                )}
              </section>
              <section className='space-y-4'>
                <h2 className='border-b pb-2 text-lg text-gray-600'>Gallery</h2>
                <BusinessImageUpload />
              </section>
              <div className='flex justify-center'>
                <TimeoutGuard>
                  <Button
                    type='submit'
                    disabled={isLoading || isTimedOut}
                    className={buttonClassName}
                  >
                    {buttonLabel}
                  </Button>
                </TimeoutGuard>
              </div>
            </fieldset>
          </form>
        </Form>
      </FormProvider>
    </div>
  );
}
