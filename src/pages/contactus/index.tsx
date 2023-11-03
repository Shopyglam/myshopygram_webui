import { useState } from 'react';
import { validateRequiredField, validateEmail, validateCharacterLimit, validateOnlyNumbers } from '../../helpers/formValidation';
import TextField from '@mui/material/TextField';
import styles from "./style.module.css"
import Textarea from '../../component/textarea';

const YourComponent = () => {
  const [name, setName] = useState('');
  const [nameTouched, setNameTouched] = useState(false);
  const [phonenumber, setPhoneNumber] = useState('');
  const [phoneNumberTouched, setPhoneNumberTouched] = useState(false);
  const [email, setEmail] = useState('');
  const [emailTouched, setEmailTouched] = useState(false);
  const [message] = useState('');
  const [errors, setErrors] = useState({
    name: '',
    email: '',
    phonenumber: '',
    message: '',
  });

  const handleNameChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setName(event.target.value);
    setNameTouched(true);
    const inputValue = event.target.value;
    const limit = 12;
    const nameError = validateCharacterLimit(inputValue, limit)
    setErrors((prevErrors) => ({
      ...prevErrors,
      name: nameError,
    }));
  };

  const handlePhoneNumberChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setPhoneNumber(event.target.value);
    setPhoneNumberTouched(true);
    const inputValue = event.target.value;
    const limit = 10;
    const phoneError = validateCharacterLimit(inputValue, limit)
    setErrors((prevErrors) => ({
      ...prevErrors,
      phonenumber: phoneError,
    }));
  };

  const handleEmailChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(event.target.value);
    setEmailTouched(true);
    const inputValue = event.target.value;
    const limit = 9;
    const emailError = validateCharacterLimit(inputValue, limit) || validateEmail(email);
    setErrors((prevErrors) => ({
      ...prevErrors,
      email: emailError,
    }));
  };

  const handleFormSubmit = (event: React.FormEvent) => {
    event.preventDefault();

  };

  return (
    <form onSubmit={handleFormSubmit} className={styles.dashboard}>
      <TextField
        label="Name"
        value={name}
        onChange={handleNameChange}
        required
        className={styles.input}
        inputProps={{ maxLength: 13 }}
      />
      {nameTouched && errors.name && <p className='msRedColor'>{errors.name}</p>}
      <br /><br />
      <TextField
        // type="number"
        label="Phone Number"
        value={phonenumber}
        onChange={handlePhoneNumberChange}
        required
        className={styles.input}
        inputProps={{ maxLength: 11 }}
      />
      {phoneNumberTouched && errors.phonenumber && <p className='msRedColor'>{errors.phonenumber}</p>}
      <br /><br />
      <TextField
        type="email"
        label="Email"
        value={email}
        onChange={handleEmailChange}
        required
        className={styles.input}
        inputProps={{ maxLength: 10 }}
      />
      {emailTouched && errors.email && <p className='msRedColor'>{errors.email}</p>}
      <br /><br />
      <Textarea
        label="Message"
        value={message}
        multiline
        rows={4}
      />
      <br /><br />
      <button type="submit">Submit</button>
    </form>
  );
};

export default YourComponent;