'use client';

import { useRouter } from 'next/navigation';

import BusinessesForm from '@/app/components/adminDashboard/businesses/businessesForm/BusinessesForm';
import { useCreateBusinessMutation } from '@/app/redux/features/businessApi/businessApi';
import { useAppSelector } from '@/app/redux/store';
import { BusinessFormSchemaState } from '@/app/types/business/BusinessSchemaType';
import { BusinessCreateType } from '@/app/types/business/BusinessType';
import { BusinessCreateFieldType } from '@/app/types/business/FormFieldsType';
import { CategoryFilterEnum } from '@/app/types/enums/CategoryFilterEnum';
import { UserRoleEnum } from '@/app/types/enums/UserRoleEnum';
import { businessCreateFormSchema } from '@/app/utils/formValidations/businessFormSchema';
import { showToastSuccess } from '@/app/utils/showToastMessage';

interface CreateBusinessPageProps {
  redirectTo: string;
}

export default function CreateBusinessPage({
  redirectTo,
}: CreateBusinessPageProps) {
  const router = useRouter();
  const role = useAppSelector((state) => state.user.role);
  const isAdmin =
    role === UserRoleEnum.ADMIN || role === UserRoleEnum.SUPER_ADMIN;
  const [createBusiness, { isLoading, isError }] = useCreateBusinessMutation();

  const defaultValues: BusinessCreateType = {
    title: '',
    shortDescription: '',
    fullDescription: '',
    logo: null,
    address: {
      street: '',
      latitude: '',
      longitude: '',
    },
    category: CategoryFilterEnum.ALL,
    galleryPhotos: [],
  };

  const formFields: BusinessCreateFieldType[] = [
    {
      label: 'title',
      displayLabel: 'Title',
      isRequired: true,
    },
  ];

  const textFormFields: BusinessCreateFieldType[] = [
    {
      label: 'shortDescription',
      displayLabel: 'Short Description',
      isRequired: true,
    },
    {
      label: 'fullDescription',
      displayLabel: 'Full Description',
    },
  ];

  const onSubmit = async (data: BusinessFormSchemaState) => {
    try {
      const formData = new FormData();
      formData.append('Title', data.title);
      formData.append('ShortDescription', data.shortDescription);
      formData.append('FullDescription', data.fullDescription ?? '');
      formData.append('Logo', data.logo ?? '');
      formData.append('Address.Street', data.address.street);
      formData.append('Address.Latitude', data.address.latitude);
      formData.append('Address.Longitude', data.address.longitude);
      formData.append('Category', CategoryFilterEnum[data.category]);
      data.galleryPhotos.forEach((photo) => {
        formData.append('GalleryPhotos', photo.file);
      });

      const response = await createBusiness(formData).unwrap();

      if (response && response.id) {
        showToastSuccess(
          isAdmin
            ? 'Business created successfully'
            : 'Business request submitted for approval'
        );
        router.push(redirectTo);
      }
    } catch (error) {}
  };

  return (
    <div className='my-10 flex justify-center'>
      <BusinessesForm
        defaultValues={defaultValues}
        resolver={businessCreateFormSchema}
        onSubmit={onSubmit}
        formFields={formFields}
        textFormFields={textFormFields}
        buttonLabel={isAdmin ? 'Create Business' : 'Submit for approval'}
        buttonClassName='bg-[#1db354] hover:bg-[#189a47]'
        isPending={isLoading}
        isError={isError}
      />
    </div>
  );
}
