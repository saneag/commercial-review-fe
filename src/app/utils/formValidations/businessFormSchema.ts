import z from 'zod';

import { CategoryFilterEnum } from '@/app/types/enums/CategoryFilterEnum';
import { imageFileSchema } from '@/app/utils/formValidations/imageFileSchema';

export const businessCreateFormSchema = z.object({
  title: z
    .string({
      error: (issue) =>
        issue.input === undefined ? 'Title is required' : 'Title is required',
    })
    .min(1, { message: 'Title must is required' })
    .max(255, {
      message: 'Title must be less than 255 characters',
    }),
  shortDescription: z
    .string({
      error: (issue) =>
        issue.input === undefined
          ? 'Short description is required'
          : 'Short description is required',
    })
    .min(1, { message: 'Short description is required' })
    .max(500, {
      message: 'Short description must be less than 500 characters',
    }),
  fullDescription: z.string().optional(),
  logo: imageFileSchema,
  address: z.object({
    street: z
      .string({
        error: (issue) =>
          issue.input === undefined
            ? 'Street is required'
            : 'Street is required',
      })
      .min(1, { message: 'Street is required' }),
    latitude: z
      .string({
        error: (issue) =>
          issue.input === undefined
            ? 'Latitude is required'
            : 'Latitude is required',
      })
      .min(1, { message: 'Latitude is required' }),
    longitude: z
      .string({
        error: (issue) =>
          issue.input === undefined
            ? 'Longitude is required'
            : 'Longitude is required',
      })
      .min(1, { message: 'Longitude is required' }),
  }),
  category: z
    .nativeEnum(CategoryFilterEnum, {
      error: (issue) =>
        issue.input === undefined
          ? 'Category is required'
          : 'Category is required',
    })
    .refine((value) => value !== CategoryFilterEnum.ALL, {
      message: 'Category is required',
    }),
  galleryPhotos: z.array(z.any()),
  photosToDelete: z.array(z.number()).optional(),
});
