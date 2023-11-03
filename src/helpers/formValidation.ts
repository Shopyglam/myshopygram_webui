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


export const validateOnlyNumbers = (field: string) => {
  if (!/^\d+$/.test(field)) {
    return 'Only numbers are allowed.';
  }
  return '';
};

export const validateCharacters = (field: string) => {
  if (!/^\d$/.test(field)) {
    return 'Invalid. Only a 4-digit number is allowed.';
  }
  return '';
};


export const validateCharactersAllowed = (field: string) => {
  if (!/^[a-zA-Z]+$/.test(field)) {
    return 'Invalid. Only letters are allowed.';
  }
  return '';
};


export const validateCharacterLimit = (inputValue: any, limit: number): string => {
  if (inputValue.length > limit) {
    return `Max ${limit} character limit`;
  }
  return '';
};

//characterLimit(300)
//allowred maximum 300 characters
//only number is allowed
//only 4 digit number is allowed