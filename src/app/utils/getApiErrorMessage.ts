// Pulls a readable message out of an RTK Query error (string body or ProblemDetails).
export const getApiErrorMessage = (error: any): string => {
  const data = error?.data;

  if (typeof data === 'string') return data;

  if (Array.isArray(data?.errors)) {
    const messages = data.errors
      .map((item: any) => item?.errorMessage ?? item?.message)
      .filter(Boolean);

    if (messages.length > 0) return messages.join(' ');
  }

  return data?.detail ?? data?.title ?? '';
};
