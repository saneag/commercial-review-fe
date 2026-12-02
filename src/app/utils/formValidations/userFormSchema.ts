import z from 'zod';

import {
  firstName,
  lastName,
} from '@/app/utils/formValidations/authFormSchema';
import { imageFileSchema } from '@/app/utils/formValidations/imageFileSchema';

export const userFormSchema = z.object({
  firstName,
  lastName,
  avatar: imageFileSchema,
});
