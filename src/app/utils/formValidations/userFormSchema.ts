import z from 'zod';

const MAX_FILE_SIZE = 5000000;
const ACCEPTED_IMAGE_TYPES = [
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/webp',
];

import {
  email,
  firstName,
  lastName,
} from '@/app/utils/formValidations/authFormSchema';

export const userFormSchema = z.object({
  firstName,
  lastName,
  email,
  avatar: z.any().superRefine((file, ctx) => {
    if (!(file instanceof File)) return;

    if (file.size > MAX_FILE_SIZE) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'File size should be less than 5MB',
      });
    }

    if (!ACCEPTED_IMAGE_TYPES.includes(file.type)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'Only jpeg, jpg, png, webp files are allowed',
      });
    }
  }),
});
