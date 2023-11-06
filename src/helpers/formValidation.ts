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

const isEmpty = (value: any) =>
  value === undefined ||
  value === null ||
  (typeof value === 'object' && Object.keys(value).length === 0) ||
  (typeof value === 'string' && value.trim().length === 0);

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

export const validateCharacterLimit = (inputValue: any):string => {
  if (inputValue.length > 10) {
    return "Exceeded 10 character limit";
  }
  return "";
};


//characterLimit(300)
//allowred maximum 300 characters
//only number is allowed
//only 4 digit number is allowed