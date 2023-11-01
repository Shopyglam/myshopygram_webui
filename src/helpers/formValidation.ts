export const validateEmail = (email: string) => {
  if (!email) {
    return 'Email is required.';
  } else if (!/\S+@\S+\.\S+/.test(email)) {
    return 'Invalid email address.';
  }
  return '';
};

export const validateLastNameRequiredField = (field: string) => {
  if (!field) {
    return 'Last name is required.';
  } else if (field.length > 10) {
    return 'Last name should not exceed 10 characters.';
  }
  return '';
};

export const validateOnlyNumbers = (field: string) => {
  if (!/^\d+$/.test(field)) {
    return 'Only numbers are allowed.';
  }
  return '';
};

export const validatePasswordOnlyFourDigits = (field: string) => {
  if (!field) {
    return 'Password is required.';
  } else if (field.length < 4 || field.length > 10 || !/^\d{2,}$/.test(field)) {
    return 'Password must be a number with a minimum length of 4 and a maximum length of 10.';
  }
  return '';
};

export const validateCharactersAllowed = (field: string) => {
  if (!/^[a-zA-Z]+$/.test(field)) {
    return 'Invalid. Only letters are allowed.';
  }
  return '';
};

export const validateTextarea = (field: string) => {
  if (!field) {
    return 'Textarea is required.';
  } else if (field.length > 300) {
    return 'Textarea should not exceed 300 characters.';
  }
  return '';
};

//characterLimit(300) //allowred maximum 300 characters
//only number is allowed
//only 4 digit number is allowed