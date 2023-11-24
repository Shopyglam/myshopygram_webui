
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
    <>
      <form onSubmit={handleSubmit} className={styles.main}>
        <FormControl>
          <TextField
            label="First Name"
            className={styles.field}
            required
            value={formData.firstname}
            onChange={(e) => handleInputChange("firstname", e.target.value)}
            error={!!formErrors.firstname}
            helperText={formErrors.firstname}
            variant="outlined"
            style={{ borderColor: formErrors.firstname ? "red" : "" }}
          />
        </FormControl>
        <br />
        <FormControl>
          <TextField
            label="Last Name"
            className={styles.field}
            required
            value={formData.lastname}
            onChange={(e) => handleInputChange("lastname", e.target.value)}
            error={!!formErrors.lastname}
            helperText={formErrors.lastname}
            variant="outlined"
            style={{ borderColor: formErrors.lastname ? "red" : "" }}
          />
        </FormControl>
        <br />
        <FormControl>
          <TextField
            label="phone no"
            className={styles.field}
            required
            value={formData.phone}
            onChange={(e) => handleInputChange("phone", e.target.value)}
            error={!!formErrors.phone}
            helperText={formErrors.phone}
            variant="outlined"
            style={{ borderColor: formErrors.phone ? "red" : "" }}
          />
        </FormControl>
        <br />
        <FormControl>
          <TextField
            label="Email"
            className={styles.field}
            required
            value={formData.email}
            onChange={(e) => handleInputChange("email", e.target.value)}
            error={!!formErrors.email}
            helperText={formErrors.email}
            variant="outlined"
            style={{ borderColor: formErrors.email ? "red" : "" }}
          />
        </FormControl>
        <br />
        <FormControl>
          <TextField
            label="Password"
            className={styles.field}
            type="password"
            required
            value={formData.password}
            onChange={(e) => handleInputChange("password", e.target.value)}
            error={!!formErrors.password}
            helperText={formErrors.password}
            variant="outlined"
            style={{ borderColor: formErrors.password ? "red" : "" }}
          />
        </FormControl>
        <br />
        <Button
          variant="contained"
          type="submit"
          className={styles.button}
          disabled={!!Object.values(formErrors).find((error) => error)}
        >
          Submit
        </Button>
      </form>
    </>
  );
};

export default YourComponent;