import z from 'zod';

export const commentCreateFormSchema = z.object({
  text: z
    .string()
    .min(1, {
      message: 'Comment text is required',
    })
    .max(500, {
      message: 'Comment text must be less than 500 characters',
    }),
  businessId: z.coerce
    .number({
      error: (issue) =>
        issue.input === undefined
          ? 'Business id is required!'
          : 'Business id is required!',
    })
    .int(),
  reviewAuthorId: z.coerce
    .number({
      error: (issue) =>
        issue.input === undefined
          ? 'Author id is required!'
          : 'Author id is required!',
    })
    .int(),
});

export const commentUpdateFormSchema = z.object({
  text: z
    .string()
    .min(1, {
      message: 'Comment text is required',
    })
    .max(500, {
      message: 'Comment text must be less than 500 characters',
    }),
});
