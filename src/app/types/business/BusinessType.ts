import { ImageType } from 'react-images-uploading';

import { CategoryFilterEnum } from '@/app/types/enums/CategoryFilterEnum';

export interface BaseBusinessType {
  title: string;
  shortDescription: string;
  fullDescription: string;
  address: AddressType;
  category: CategoryFilterEnum;
}

export interface AddressType {
  street: string;
  latitude: string;
  longitude: string;
}

export enum BusinessStatusEnum {
  Approved = 0,
  Pending = 1,
}

export interface BusinessType extends BaseBusinessType {
  id: number;
  status: BusinessStatusEnum;
  rating: number;
  reviewsCount: number;
  logoPath: string | null;
  ownerId: number;
  ownerName?: string;
  galleryPhotos: GalleryPhotoType[];
}

export interface BusinessRequestType {
  business: BusinessType;
  ownerName: string;
  ownerEmail: string;
  createdDate: string;
}

export interface BusinessCreateType extends BaseBusinessType {
  logo: File | string | null;
  galleryPhotos: ImageType[];
}

export interface BusinessUpdateType extends BusinessCreateType {
  id: number;
  photosToDelete: number[];
}

export type BusinessCRUDType = BusinessCreateType | BusinessUpdateType;

export interface GalleryPhotoType {
  id: number;
  path: string;
}
