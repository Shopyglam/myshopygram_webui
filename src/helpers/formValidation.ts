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
    if (!/^\d$/.test(field)) {
      return `Invalid. Max ${limit} character are allowed.`;
    }
    return '';
  };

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

  export const validateNumberLimit = (inputValue: any, limit: number): string => {
    if (inputValue.length > limit) {
      return `Invalid. Only a ${limit}-digit number are allowed.`;
    }
    return '';
  };











// export const validateEmail = (email: string) => {
//     if (!email) {
//         return 'Email is required.';
//     } else if (!/\S+@\S+\.\S+/.test(email)) {
//         return 'Invalid email address.';
//     }
//     return '';
// };
// export const validatePhoneNumber = (phone:number) => {
//     const phoneString = phone.toString(); // Convert to a string for validation
//     if (!phoneString) {
//         return 'Phone number is required.';
//     } else if (!/^\d{10}$/.test(phoneString)) {
//         return 'Invalid phone number. Please enter a 10-digit number without spaces or special characters.';
//     }
//     return '';
// };



  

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
