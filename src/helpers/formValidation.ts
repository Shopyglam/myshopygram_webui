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
export const validatePhoneNumber = (phone:number) => {
    const phoneString = phone.toString(); // Convert to a string for validation
    if (!phoneString) {
        return 'Phone number is required.';
    } else if (!/^\d{10}$/.test(phoneString)) {
        return 'Invalid phone number. Please enter a 10-digit number without spaces or special characters.';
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



export const validatePassword = (password: string) => {
    if (!password) {
        return 'Password is required.';
    } else if (password.length < 6) {
        return 'Password must be at least 6 characters long.';
    }
    return '';
};

const isEmpty = (value: any) =>
  value === undefined ||
  value === null ||
  (typeof value === 'object' && Object.keys(value).length === 0) ||
  (typeof value === 'string' && value.trim().length === 0);

export default isEmpty;
