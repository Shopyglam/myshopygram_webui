// "use client";
// import { Button, FormControl, FormHelperText } from '@mui/material';
// import TextField from '@mui/material/TextField';
// import React, { useState } from "react";
// import styles from './sample.module.scss'
// import { validateEmail, validatePassword, validateFirstName, validateLastName } from '../helpers/formValidation';

// export const validateRequiredField = (field: string) => {
//     if (!field) {
//         return 'Field is required.';
//     }
//     return '';
// };

// const Form: React.FC = () => {
//     const [formData, setFormData] = useState<{ email: string; password: string; firstname: string; lastname: string; }>({ firstname: '', lastname: '', email: '', password: '' });
//     const [formErrors, setFormErrors] = useState<{ firstname: string; lastname: string, email: string; password: string }>({ firstname: '', lastname: '', email: '', password: '' });
//     // const [error, setError] = useState(false);
//     // const [value, setValue] = useState('');

//     const handleInputChange = (key: string, value: string) => {
//         const newFormData = { ...formData, [key]: value };
//         setFormData(newFormData);
//         let errorMessage = '';
//         if (key === 'firstname') {
//             errorMessage = validateFirstName(value);
//         }
//         if (key === 'lastname') {
//             errorMessage = validateLastName(value);
//         }
//         if (key === 'email') {
//             errorMessage = validateEmail(value);
//         }
//         if (key === 'password') {
//             errorMessage = validatePassword(value);
//         }
//         setFormErrors({ ...formErrors, [key]: errorMessage });
        
//     };

//     const handleSubmit = (e: React.FormEvent) => {
//         e.preventDefault();
//         if (formData) {
//             console.log("Form", formData);
//         }
//     };

//     return (
//         <>
//             <form onSubmit={handleSubmit} className={styles.main}>
//                 <FormControl>
//                     <TextField
//                         label="First Name"
//                         className={styles.field}
//                         required
//                         value={formData.firstname}
//                         onChange={(e) => handleInputChange('firstname', e.target.value)}
//                         error={!!formErrors.firstname}
//                         helperText={formErrors.firstname}
//                         variant="outlined"
//                         style={{ borderColor: formErrors.firstname ? 'red' : '' }}
//                     />
//                 </FormControl>
//                 <br />
//                 <FormControl>
//                     <TextField
//                         label="Last Name"
//                         className={styles.field}
//                         required
//                         value={formData.lastname}
//                         onChange={(e) => handleInputChange('lastname', e.target.value)}
//                         error={!!formErrors.lastname}
//                         helperText={formErrors.lastname}
//                         variant="outlined"
//                         style={{ borderColor: formErrors.lastname ? 'red' : '' }}
//                     />
//                 </FormControl>
//                 <br />
//                 <FormControl>
//                     <TextField
//                         label="Email"
//                         className={styles.field}
//                         required
//                         value={formData.email}
//                         onChange={(e) => handleInputChange('email', e.target.value)}
//                         error={!!formErrors.email}
//                         helperText={formErrors.email}
//                         variant="outlined"
//                         style={{ borderColor: formErrors.email ? 'red' : '' }}
//                     />
//                 </FormControl>
//                 <br />
//                 <FormControl>
//                     <TextField
//                         label="Password"
//                         className={styles.field}
//                         type="password"
//                         required
//                         value={formData.password}
//                         onChange={(e) => handleInputChange('password', e.target.value)}
//                         error={!!formErrors.password}
//                         helperText={formErrors.password}
//                         variant="outlined"
//                         style={{ borderColor: formErrors.password ? 'red' : '' }}
//                     />
//                 </FormControl>
//                 <br />
//                 <Button variant="contained" type="submit" className={styles.button} disabled={!!Object.values(formErrors).find((error) => error)}>
//                     Submit
//                 </Button>
//             </form>
//         </>
//     )
// }
// export default Form;


// import React, { useState } from 'react';
// import TextField from '@mui/material/TextField';
// import { validateLastNameRequiredField, validateCharactersAllowed } from '../helpers/formValidation';

// const YourPage = () => {
//   const [lastName, setLastName] = useState('');
//   const [requiredError, setRequiredError] = useState('');
//   const [characterError, setCharacterError] = useState('');

//   const handleLastNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const value = e.target.value;
//     setLastName(value);
//     setRequiredError(validateLastNameRequiredField(value));
//     setCharacterError(validateCharactersAllowed(value));
//   };

//   return (
//     <div>
//       <TextField
//         label="Last Name"
//         value={lastName}
//         onChange={handleLastNameChange}
//         error={requiredError || characterError ? true : false}
//         helperText={requiredError || characterError}
//       />
//     </div>
//   );
// };

// export default YourPage;
// YourComponent.tsx

import React, { useState } from 'react';
import TextField from '@mui/material/TextField';
import { validatePasswordOnlyFourDigits, validateLastNameRequiredField } from '../helpers/formValidation'; // Update the path accordingly

const YourComponent = () => {
  const [lastName, setLastName] = useState('');
  const [password, setPassword] = useState('');
  const [lastNameError, setLastNameError] = useState('');
  const [passwordError, setPasswordError] = useState('');

  const handleLastNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setLastName(value);
    setLastNameError(validateLastNameRequiredField(value));
  };

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setPassword(value);
    setPasswordError(validatePasswordOnlyFourDigits(value));
  };

  return (
    <div>
      <TextField
        label="Last Name"
        value={lastName}
        onChange={handleLastNameChange}
        error={!!lastNameError}
        helperText={lastNameError}
        inputProps={{ maxLength: 300 }}
      />
      <TextField
        label="Password"
        type="text"
        value={password}
        onChange={handlePasswordChange}
        error={!!passwordError}
        helperText={passwordError}
      />
    </div>
  );
};

export default YourComponent;
