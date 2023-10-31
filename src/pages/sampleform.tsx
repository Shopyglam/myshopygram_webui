"use client";
import { Button, FormControl, FormHelperText } from '@mui/material';
import TextField from '@mui/material/TextField';
import React, { useState } from "react";
import styles from './sample.module.scss'
import { validateEmail, validatePassword, validateFirstName, validateLastName } from '../helpers/formValidation';

const Form: React.FC = () => {
    const [formData, setFormData] = useState<{
        phone: unknown; email: string; password: string; firstname: string; lastname: string; 
}>({ firstname: '',phone: '', lastname: '', email: '', password: '' });
    const [formErrors, setFormErrors] = useState<{ firstname: string; lastname: string,phone:'', email: string; password: string }>({ firstname: '',phone: '', lastname: '', email: '', password: '' });
    // const [error, setError] = useState(false);
    // const [value, setValue] = useState('');

    const handleInputChange = (key: string, value: string) => {
        const newFormData = { ...formData, [key]: value };
        setFormData(newFormData);
        let errorMessage = '';
        if (key === 'firstname') {
            errorMessage = validateFirstName(value);
        }
        if (key === 'lastname') {
            errorMessage = validateLastName(value);
        }
        if (key === 'phone') {
            errorMessage = validateFirstName(value);
        }
        if (key === 'email') {
            errorMessage = validateEmail(value);
        }
        if (key === 'password') {
            errorMessage = validatePassword(value);
        }
        setFormErrors({ ...formErrors, [key]: errorMessage });

    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (formData) {
            console.log("Form", formData);
        }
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
                        onChange={(e) => handleInputChange('firstname', e.target.value)}
                        error={!!formErrors.firstname}
                        helperText={formErrors.firstname}
                        variant="outlined"
                        style={{ borderColor: formErrors.firstname ? 'red' : '' }}
                    />
                </FormControl>
                <br />
                <FormControl>
                    <TextField
                        label="Last Name"
                        className={styles.field}
                        required
                        value={formData.lastname}
                        onChange={(e) => handleInputChange('lastname', e.target.value)}
                        error={!!formErrors.lastname}
                        helperText={formErrors.lastname}
                        variant="outlined"
                        style={{ borderColor: formErrors.lastname ? 'red' : '' }}
                    />
                </FormControl>
                <br />
                <FormControl>
                    <TextField
                        label="phone no"
                        className={styles.field}
                        required
                        value={formData.phone}
                        onChange={(e) => handleInputChange('phone', e.target.value)}
                        error={!!formErrors.phone}
                        helperText={formErrors.phone}
                        variant="outlined"
                        style={{ borderColor: formErrors.phone ? 'red' : '' }}
                    />
                </FormControl>
                <br />
                <FormControl>
                    <TextField
                        label="Email"
                        className={styles.field}
                        required
                        value={formData.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        error={!!formErrors.email}
                        helperText={formErrors.email}
                        variant="outlined"
                        style={{ borderColor: formErrors.email ? 'red' : '' }}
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
                        onChange={(e) => handleInputChange('password', e.target.value)}
                        error={!!formErrors.password}
                        helperText={formErrors.password}
                        variant="outlined"
                        style={{ borderColor: formErrors.password ? 'red' : '' }}
                    />
                </FormControl>
                <br />
                <Button variant="contained" type="submit" className={styles.button} disabled={!!Object.values(formErrors).find((error) => error)}>
                    Submit
                </Button>
            </form>
        </>
    )
}
export default Form;