
import React, { useState } from 'react';
import TextField from '@mui/material/TextField';
import {   } from '../helpers/formValidation'; // Update the path accordingly

const YourComponent = () => {
  const [lastName, setLastName] = useState('');
  const [password, setPassword] = useState('');
  const [lastNameError, setLastNameError] = useState('');
  const [passwordError, setPasswordError] = useState('');

  const handleLastNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setLastName(value);
    setLastNameError((value));
  };

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setPassword(value);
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