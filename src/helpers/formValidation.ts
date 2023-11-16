export const validateFirstName = (firstname: string) => {
    if (!firstname) {
        return 'First name is required.';
    } else if (!/^[a-zA-Z]+$/.test(firstname)) {
        return 'Invalid first name. Only letters are allowed.';
    }
    return '';
};
export const validateLastName = (lastname: string) => {
    if (!lastname) {
        return 'Last name is required.';
    } else if (!/^[a-zA-Z]+$/.test(lastname)) {
        return 'Invalid last name. Only letters are allowed.';
    }
    return '';
};
export const validateEmail = (email: string) => {
    if (!email) {
        return 'Email is required.';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
        return 'Invalid email address.';
    }
    return '';
};
// export const validatePhoneNumber = (phone:number) => {
//     const phoneString = phone.toString(); // Convert to a string for validation
//     if (!phoneString) {
//         return 'Phone number is required.';
//     } else if (!/^\d{10}$/.test(phoneString)) {
//         return 'Invalid phone number. Please enter a 10-digit number without spaces or special characters.';
//     }
//     return '';
// };
export const validatePhoneNumber = (phone: string): string => {
    const isValidLength = phone.length >= 11;
    const isValidFormat = /^\d{0,11}$/.test(phone);
  
    if (!isValidLength) {

      return "";
    }
  
    if (!isValidFormat) {
      return "Invalid phone number format";
    }
  
    return "Phone number must be exactly 10 digits";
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



export const validatePassword = (password: string) => {
    if (!password) {
        return 'Password is required.';
    } else if (password.length < 6) {
        return 'Password must be at least 6 characters long.';
    }
    return '';
};
export const validatePincode = (pincode: string) => {
    if (!pincode) {
        return 'Pincode is required.';
    } else if (!/^\d{6}$/.test(pincode)) {
        return 'Invalid pincode. Please enter a 6-digit number.';
    }
    return '';
};
// utils/validation.js
export const validateAddress = (address:string) => {
    if (!address) {
        return 'Address is required.';
    } else if (address.length > 50) {
        return 'Address is too long. Please limit it to 50 characters.';
    }
    return '';
};

export const validateRoad = (road:string) => {
    if (!road) {
        return 'road is required.';
    } else if (road.length > 50) {
        return 'road is too long. Please limit it to 50 characters.';
    }
    return '';
};

export const validateusername = (username: string) => {
    if (!username) {
        return 'user name is required.';
    } else if (!/^[a-zA-Z]+$/.test(username)) {
        return 'Invalid user name. Only letters are allowed.';
    }
    else if (username.length > 20) {
        return 'username is too long. Please limit it to 20 characters.';
    }
    return '';
};

export const validateshopname = (shopname: string) => {
    if (!shopname) {
        return 'Shop name is required.';
    } else if (!/^[a-zA-Z]+$/.test(shopname)) {
        return 'Invalid user name. Only letters are allowed.';
    }
    else if (shopname.length > 30) {
        return 'shopname is too long. Please limit it to 30 characters.';
    }
    return '';
};



const isEmpty = (value: any) =>
  value === undefined ||
  value === null ||
  (typeof value === 'object' && Object.keys(value).length === 0) ||
  (typeof value === 'string' && value.trim().length === 0);

export default isEmpty;
