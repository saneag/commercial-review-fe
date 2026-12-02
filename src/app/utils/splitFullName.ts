// "John" -> first name only; "John Michael Doe" -> first "John", last "Michael Doe".
export const splitFullName = (fullName: string) => {
  const [firstName = '', ...rest] = fullName.trim().split(/\s+/);

  return { firstName, lastName: rest.join(' ') };
};
