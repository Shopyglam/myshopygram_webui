// validation.ts
export const validateRequiredField = (field: string) => {
  if (!field) {
      return 'Field is required.';
  }
  return '';
};

// validation.ts

export const validateEmail = (email: string): string => {
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return 'Invalid email address.';
  }
  return '';
};

export const validatePhoneNumber = (phone:number) => {
    const phoneString = phone.toString(); // Convert to a string for validation
    if (!phoneString) {
        return 'Phone number is required.';
    } else if (!/^\d{10}$/.test(phoneString)) {
        return 'Invalid phone number. Please enter a 10-digit number without spaces or special characters.';
    }
    return '';
};


export const validateOnlyNumbers = (field: string) => {
  if (!/^\d+$/.test(field)) {
    return 'Only numbers are allowed.';
  }
  return '';
};

export const validateCharactersLimit = (field: string, limit: number) => {
  if (!/^\d$/.test(field)) {
    return `Invalid. Max ${limit} character are allowed.`;
  }
  return '';
};


export const validateCharactersAllowed = (field: string) => {
  if (!/^[a-zA-Z]+$/.test(field)) {
    return 'Invalid. Only letters are allowed.';
  }
  return '';
};


export const validateNumberLimit = (inputValue: any, limit: number): string => {
  if (inputValue.length > limit) {
    return `Invalid. Only a ${limit}-digit number are allowed.`;
  }
  if (inputValue.length >= 1 && inputValue.length  < limit) {
    return `Invalid. Only a ${limit}-digit number are allowed.`;
  }
  return '';
};

export const validateBirthDate = (birthdate: string): string => {
  if (!birthdate) {
    return 'Birth date is required.';
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(birthdate)) {
    return 'Invalid birth date format. Please use the YYYY-MM-DD format.';
  }
  const currentDate = new Date();
  const inputDate = new Date(birthdate);

  if (inputDate > currentDate) {
    return 'Invalid birth date. Please enter a date in the past.';
  }
  return '';
};