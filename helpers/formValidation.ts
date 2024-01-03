export const validateRequiredField = (field: string) => {
    if (!field) {
        return 'Field is required.';
    }
    return '';
  };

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
  export const validateCharactersLimit = (field: string, limit: number) => {
    if (field.length > limit) {
      return `Invalid. Maximum ${limit} characters allowed.`;
    }
    return '';
  };
  // export const validateCharactersLimit = (field: string, limit: number) => {
  //   if (!/^\d$/.test(field)) {
  //     return `Invalid. Max ${limit} character are allowed.`;
  //   }
  //   return '';
  // };

  export const validateOnlyCharacters = (field: string) => {
    if (!/^[a-zA-Z]+$/.test(field)) {
      return 'Only characters are allowed.';
    }
    return '';
  };

  export const validateCharactersAllowed = (field: string) => {
    if (!/^[a-zA-Z]+$/.test(field)) {
      return 'Invalid. Only letters are allowed.';
    }
    return '';
  };

export const validateMessage = (message:any) => {
    if (!message) {
        return 'Message is required.';
    } else if (message.length > 300) {
        return 'Message is too long. Please limit it to 300 characters.';
    } else if (/[@$#%]/.test(message)) {
        return 'Message should not contain @, #, $, or %.';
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

export const validateStringNumber =(value:string)=> {
  const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]$/;

  if (!panRegex.test(value)) {
    return "Should be of 10 characters. Should be a combination of A-Z and 0-9.";
  }

  return "";
}

export const validateGSTNumber=(value:string)=> {
  const gstRegex = /^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}[Z]{1}[0-9A-Z]{1}$/;

  if (!gstRegex.test(value)) {
    return "Invalid GST number. Please enter valid number.";
  }

  return "";
}
export const validateBankAccountNumber=(accountNumber:string)=>{
  const accountNumberRegex = /^[0-9]{9,18}$/;
  if (!accountNumberRegex.test(accountNumber)) {
    return "Invalid bank account number. Please enter a valid account number between 9 and 18 digits.";
  }

  return "";
}

export const validateIFSCCode=(ifscCode:string)=> {
  const ifscRegex = /^[A-Za-z]{4}[0][A-Z0-9]{6}$/;
  if (!ifscRegex.test(ifscCode)) {
    return "Invalid IFSC code. Please enter a valid 11-character IFSC code.";
  }

  return "";
}

