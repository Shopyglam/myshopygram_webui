// import Divider from "@mui/material/Divider";
// import style from "./style.module.css";
// import SendIcon from "@mui/icons-material/Send";
// import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
// import Button from "@mui/material/Button";
// import PhoneIcon from "@mui/icons-material/Phone";
// import EmailIcon from "@mui/icons-material/Email";
// import TwitterIcon from "@mui/icons-material/Twitter";
// import InstagramIcon from "@mui/icons-material/Instagram";
// import LocationOnSharpIcon from "@mui/icons-material/LocationOnSharp";
// import HelpSharpIcon from "@mui/icons-material/HelpSharp";
// import Inputs from "../../component/input";
// import Textareas from "../../component/textarea";
// import Grid from "@mui/material/Grid";
// import Box from "@mui/material/Box";
// import { styled } from "@mui/material/styles";
// import { useState } from "react";
// import { validatePhone , validateCharacterLimit , validateEmail, validateRequiredField} from "../../helpers/formValidation";

// const FormComponent = () => {
//   const [firstName, setFirstName] = useState('');
//   const [email, setEmail] = useState('');
//   const [phone, setPhone] = useState('');
//   const [textarea, setTextarea] = useState('');
//   const [firstNameError, setFirstNameError] = useState('');
//   const [emailError, setEmailError] = useState('');
//   const [phoneError, setPhoneError] = useState('');
//   const [textareaError, setTextareaError] = useState('');



//   const handleFirstNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const value = e.target.value;
//     setFirstName(value);
//     setFirstNameError(validateRequiredField(value));
//   };

//   const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const value = e.target.value;
//     setEmail(value);
//     setEmailError(validateEmail(value));
//   };

//   const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const value = e.target.value;
//     setPhone(value);
//     setPhoneError(validatePhone(value));
//   };

//   const handleTextareaChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
//     const value = e.target.value;
//     setTextarea(value);
//     setTextareaError(validateCharacterLimit(value));

//   };

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault();

//     // Perform additional logic here, such as submitting data to a server
//     if (!firstNameError && !emailError && !phoneError && !textareaError) {
//       console.log('Form submitted:', { firstName, email, phone, textarea });
//     }
//   }
//   return (
//     <form onSubmit={handleSubmit}>
//       <div>
//         <Inputs
//           type="text"
//           value={firstName}
//           onChange={handleFirstNameChange}
//           placeholder="First Name"
//         />
//         {firstNameError && <p style={{ color: 'red' }}>{firstNameError}</p>}
//       </div>

//       <br />
//       <br />
//       <div>
//         <Inputs
//           type="email"
//           value={email}
//           onChange={handleEmailChange}
//           placeholder="Email"
//         />
//         {emailError && <p style={{ color: 'red' }}>{emailError}</p>}
//       </div>

//       <br />
//       <br />
//       <div>
//         <Inputs
//           type="tel"
//           value={phone}
//           onChange={handlePhoneChange}
//           placeholder="Phone"
//         />
//         {phoneError && <p style={{ color: 'red' }}>{phoneError}</p>}
//       </div>

//       <br />
//       <br />
//       <div>
//         <Textareas
//           value={textarea}
//           onChange={handleTextareaChange}
//           placeholder="Textarea (max 300 characters)"
//         />
//         {textareaError && <p style={{ color: 'red' }}>{textareaError}</p>}
//       </div>
// <br />
//       <Button variant="outlined"  type="submit">Submit</Button>

//     </form>
//   );
// };
// const FormComponent = () => {
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     phone: "",
//     message: "",
//   });

//   const [errors, setErrors]: any = useState({});

//   const handleInputChange = (e: { target: { id: any; value: any } }) => {
//     const { id, value } = e.target;
//     setFormData({
//       ...formData,
//       [id]: value,
//     });
//   };

//   const validateForm = () => {
//     const newErrors: any = {};

//     if (formData.name.length > 20 || !/^[A-Za-z\s]*$/.test(formData.name)) {
//       newErrors.name =
//         "Name should be max 20 characters and contain only letters and spaces.";
//     }

//     if (
//       formData.email.length > 250 ||
//       !/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,4}$/.test(formData.email)
//     ) {
//       newErrors.email = "Invalid email format or exceeds 250 characters.";
//     }

//     if (formData.phone.length > 10 || !/^\d{10}$/.test(formData.phone)) {
//       newErrors.phone = "Invalid phone number format (10 digits allowed).";
//     }

//     if (
//       formData.message.length > 250 ||
//       /[^A-Za-z0-9\s.,!?'"()]/.test(formData.message)
//     ) {
//       newErrors.message =
//         "Message should be max 250 characters and contain only alphanumeric characters and common punctuation.";
//     }

//     setErrors(newErrors);

//     // Return true if there are no errors, indicating a valid form
//     return Object.keys(newErrors).length === 0;
//   };

//   const handleSubmit = (e: { preventDefault: () => void }) => {
//     e.preventDefault();

//     if (validateForm()) {
//       // Form is valid, you can proceed with form submission or any other action
//       console.log("Form data:", formData);
//     } else {
//       // Form is invalid, do not submit or show an error message
//       console.log("Form contains errors.");
//     }
//   };
//   return (
//     <span>
//       <nav className="header-nav">
//         <h2>
//           <ChevronLeftIcon style={{ marginBottom: "-4px" }} />
//           Contact-us
//         </h2>
//       </nav>
//       <Divider />
//       <div style={{ textAlign: "center", margin: "10px 0px" }} className="uppercase">
//         Thank you for your interest in
//         <i style={{ color: "blue" }}>Shopygram!</i>.We're always here to help
//         you with any queries you may have. You can contact us in the following
//         ways:
//       </div>

//       <form onSubmit={handleSubmit}>
//         <div>
//           <div className={style.formGroup}>
//             <span>
//               Name<span className={style.validation}>*</span>
//             </span>
//             <Inputs
//               type="name"
//               id="name"
//               name="name"
//               placeholder="Name"
//               variant="outlined"
//               className={style.inputField}
//               value={formData.name}
//               onChange={handleInputChange}
//             /><br /><br />
//             {errors.name && <p className={style.validation}>{errors.name}</p>}
//           </div>
//           <br />
//           <div className={style.formGroup}>
//             <span>
//               Email<span className={style.validation}>*</span>
//             </span>
//             <Inputs
//               name="email"
//               id="email"
//               placeholder="Email"
//               variant="outlined"
//               className={style.inputField}
//               value={formData.email}
//               onChange={handleInputChange}
//             /><br /><br />

//             {errors.email && <p className={style.error}>{errors.email}</p>}
//           </div>
//           <br />
//           <div className={style.formGroup}>
//             <span>
//               Phone Number<span className={style.validation}>*</span>
//             </span>
//             <Inputs
//               id="phone"
//               name="phone"
//               placeholder="Phone Number"
//               variant="outlined"
//               className={style.inputField}
//               value={formData.phone}
//               onChange={handleInputChange}
//             /><br /><br />
//             {errors?.phone && <p className={style.error}>{errors.phone}</p>}
//           </div>
//           <br />
//           <div className={style.formGroup}>
//             <span>
//               Message<span className={style.validation}>*</span>
//             </span>
//             <Textareas
//               id="Message"
//               placeholder="Message"
//               variant="outlined"
//               name="message"
//               className={style.inputField}
//               value={formData.message}
//               onChange={handleInputChange}
//             />
//           </div>
//           <Button
//             type="submit"
//             variant="contained"
//             className={`${style.subButton} darkBgColor`}
//             endIcon={<SendIcon />}
//           >
//             Submit
//           </Button>
//         </div>
//       </form>
//       <br />
//       <div>
//         <Grid container spacing={2}>
//           <Grid item xs={1}>
//             <LocationOnSharpIcon />
//           </Grid>
//           <Grid item xs={11}>
//             12, Level 2, Dewan Center, Jogeshwari West, Mumbai 400102.
//           </Grid>
//           <Grid item xs={1}>
//             <PhoneIcon href="tel:+918169565911" />
//           </Grid>
//           <Grid item xs={11}>
//             <a title="Give me a call">+918169565911</a>
//           </Grid>
//           <Grid item xs={1}>
//             <EmailIcon />
//           </Grid>
//           <Grid item xs={11}>
//             <a href="support@myshopygram.com" title="Send me an email">
//               support@myshopygram.com
//             </a>
//           </Grid>
//         </Grid>
//       </div>
//       <div className={style.details}>
//         <a
//           href="https://twitter.com/shopygram"
//           target="_blank"
//           className={style.socialMediaIconContainer}
//         >
//           <TwitterIcon fontSize="large" />
//         </a>
//         <a
//           href="https://instagram.com/myshopygram"
//           target="_blank"
//           className={style.socialMediaIconContainer}
//         >
//           <InstagramIcon fontSize="large" />
//         </a>
//         <a href="/" target="_blank" className={style.socialMediaIconContainer}>
//           <HelpSharpIcon fontSize="large" />
//         </a>
//       </div>
//       <p style={{ textAlign: "center" }}>
//         Thank you for choosing <i style={{ color: "blue" }}>Shopygram!</i>. We
//         appreciate your business and look forward to serving you.
//       </p>
//       <div style={{ textAlign: "center" }} className="copyright">
//         &copy; ALL RIGHTS RESERVED
//       </div>

//     </span>
//   );
// };












// import { useState } from 'react';
// import {
//   validateOnlyNumbers,
//   validateRequiredField,
//   validateEmail,
//   validateCharacterLimit,

// } from '../../helpers/formValidation';
// import Inputs from "../../component/input"
// import Textareas from "../../component/textarea"
// import styles from "./style.module.css"

// const DynamicForm = () => {
//   const [formData, setFormData] = useState({
//     firstName: '',
//     email: '',
//     phone: '',
//     textarea: '',
//   });

//   const [errors, setErrors] = useState<any>({});

//   const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
//     const { name, value } = e.target;
//     let error = '';
//     if (name === 'firstName') {
//       error = validateRequiredField(value);
//     } else if (name === 'email') {
//       const emailError = validateEmail(value);
//       const requiredFieldError = validateRequiredField(value);
//       error = emailError || requiredFieldError; // Combine both errors
//     } else if (name === 'phone') {
//       error = validateOnlyNumbers(value);
//     } else if (name === 'textarea') {
//       error = validateCharacterLimit(value);
//     }
//     setErrors((prevErrors: any) => ({
//       ...prevErrors,
//       [name]: error,
//     }));
//     setFormData((prevData) => ({
//       ...prevData,
//       [name]: value,
//     }));
//   };

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault();
//     let validationErrors: any = {};
//     Object.keys(formData).forEach((key) => {
//       let error = '';
//       if (key === 'firstName') {
//         error = validateRequiredField(formData[key]);
//       } else if (key === 'email') {
//         const emailError = validateEmail(formData[key]);
//         const requiredFieldError = validateRequiredField(formData[key]);
//         error = emailError || requiredFieldError;
//       } else if (key === 'phone') {
//         error = validateOnlyNumbers(formData[key]);
//       } else if (key === 'textarea') {
//         error = validateCharacterLimit(formData[key]);
//       }
//       if (error) {
//         validationErrors[key] = error;
//       }
//     });
//     setErrors(validationErrors);
//     if (Object.keys(validationErrors).length === 0) {
//       console.log('Form Data:', formData);
//     }
//   };
//   return (
//     <form onSubmit={handleSubmit} className={styles.dashboard}>
//       <div>
//         <Inputs
//           type="text"
//           name="firstName"
//           value={formData.firstName}
//           onChange={handleChange}
//           placeholder="First Name"
//           required
//           className={styles.input}
//         />
//         {errors.firstName && <p style={{ color: 'red' }}>{errors.firstName}</p>}
//       </div>

//       <br />
//       <br />
//       <div>
//         <Inputs
//           type="email"
//           name="email"
//           value={formData.email}
//           onChange={handleChange}
//           placeholder="Email"
//           required
//           className={styles.input}
//         />
//         {errors.email && <p style={{ color: 'red' }}>{errors.email}</p>}
//       </div>

//       <br />
//       <br />
//       <div>
//         <Inputs
//           type="text"
//           name="phone"
//           value={formData.phone}
//           onChange={handleChange}
//           placeholder="Phone"
//           className={styles.input}
//         />
//         {errors.phone && <p style={{ color: 'red' }}>{errors.phone}</p>}
//       </div>

//       <br />
//       <br />
//       <div>
//         <Textareas
//           name="textarea"
//           value={formData.textarea}
//           onChange={handleChange}
//           placeholder="Textarea (max 300 characters)"
//           className={styles.textarea}
//         />
//         {errors.textarea && <p style={{ color: 'red' }}>{errors.textarea}</p>}
//       </div>
//       <br />
//       <button type="submit">Submit</button>
//     </form>
//   );
// }

// export default DynamicForm;

















import { useState } from 'react';
import {
  validateRequiredField,
  validateEmail,
  validateCharacterLimit,
  validateOnlyNumbers
} from '../../helpers/formValidation';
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
    const nameError =
      validateCharacterLimit(name) || validateRequiredField(name);
    setErrors((prevErrors) => ({
      ...prevErrors,
      name: nameError,
    }));
  };

  const handlePhoneNumberChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setPhoneNumber(event.target.value);
  };

  const handleEmailChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(event.target.value);
    setEmailTouched(true);
    const emailError =
      validateRequiredField(email) || validateEmail(email);
    setErrors((prevErrors) => ({
      ...prevErrors,
      email: emailError,
    }));
  };


  const handleBlur = (field: string) => {
    if (field === 'name') {
      setNameTouched(true);
      setErrors((prevErrors) => ({
        ...prevErrors,
        name: validateRequiredField(name),
      }));
    } else if (field === 'phonenumber') {
      setPhoneNumberTouched(true);
      setErrors((prevErrors) => ({
        ...prevErrors,
        phonenumber: validateRequiredField(phonenumber),
      }));
    }
  };

  const handleFormSubmit = (event: React.FormEvent) => {
    event.preventDefault();

    const nameError = validateRequiredField(name);
    const phonenumberError = validateRequiredField(phonenumber);

    setErrors({
      name: nameError,
      email: validateRequiredField(email) || validateEmail(email),
      phonenumber: phonenumberError,
      message: validateRequiredField(message) || validateCharacterLimit(message),
    });
  };

  return (
    <form onSubmit={handleFormSubmit} className={styles.dashboard}>
      <TextField
        label="Name"
        value={name}
        onChange={handleNameChange}
        onBlur={() => handleBlur('name')}
        required
        className={styles.input}
      />
      {nameTouched && errors.name && <p style={{ color: 'red' }}>{errors.name}</p>}
      <br /><br />
      <TextField
        type="number"
        label="Phone Number"
        value={phonenumber}
        onChange={handlePhoneNumberChange}
        onBlur={() => handleBlur('phonenumber')}
        required
        
        className={styles.input}
      />
      {phoneNumberTouched && errors.phonenumber && <p style={{ color: 'red' }}>{errors.phonenumber}</p>}
      <br /><br />
      <TextField
        type="email"
        label="Email"
        value={email}
        onChange={handleEmailChange}
        required
        className={styles.input}
      />
      {emailTouched && errors.email && <p style={{ color: 'red' }}>{errors.email}</p>}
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