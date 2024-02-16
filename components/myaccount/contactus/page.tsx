"use client"
import { MSButton } from '@/components/button/page';
import { ChangeEvent, useState } from 'react';
import { validateRequiredField, validateEmail, validateNumberLimit, validateOnlyNumbers, validateOnlyCharacters, validateCharactersLimit } from '../../../helpers/formValidation';
import router from 'next/router';
import { MYACCOUNT } from '../../../core/routes';
import TwitterIcon from "@mui/icons-material/Twitter";
import styles from "./style.module.css"
import InstagramIcon from "@mui/icons-material/Instagram";
import Inputs from '../../../components/input/page';
import SubHeader from '../../../components/subheader/page';
import { contact_us } from '../../../core/constant';
import Textareas from '@/components/textarea/page';
import { Button, Grid, useMediaQuery } from '@mui/material';


const Contactus = () => {
  const [name, setName] = useState("");
  const [nameTouched, setNameTouched] = useState(false);
  const [phonenumber, setPhoneNumber] = useState("");
  const [phoneNumberTouched, setPhoneNumberTouched] = useState(false);
  const [email, setEmail] = useState("");
  const [emailTouched, setEmailTouched] = useState(false);
  const [message, setMessage] = useState("");
  const [messageTouched, setmessageTouched] = useState(false);
  const [errors, setErrors] = useState({
    name: "",
    email: "",
    phonenumber: "",
    message: "",
  });

  const handleNameChange = (
    event: React.ChangeEvent<HTMLInputElement>,
    limit: number
  ) => {
    setName(event.target.value);
    setNameTouched(true);
    const inputValue = event.target.value;
    const nameError = validateRequiredField(inputValue) || validateOnlyCharacters(inputValue);
    setErrors((prevErrors) => ({
      ...prevErrors,
      name: nameError,
    }));
  };

  const handleMessageChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
    setMessage(event.target.value);
    setmessageTouched(true);
    const inputValue = event.target.value;
    const messageError =
      validateRequiredField(inputValue) ||
      validateCharactersLimit(inputValue, 100); // Replace CHARACTER_LIMIT with your desired character limit
    setErrors((prevErrors) => ({
      ...prevErrors,
      message: messageError,
    }));
  };

  const handlePhoneNumberChange = (
    event: React.ChangeEvent<HTMLInputElement>,
    limit: number
  ) => {
    setPhoneNumber(event.target.value);
    setPhoneNumberTouched(true);
    const inputValue = event.target.value;
    const phoneError = validateCharactersLimit(inputValue, limit) || validateRequiredField(phonenumber) || validateOnlyNumbers(phonenumber);
    setErrors((prevErrors) => ({
      ...prevErrors,
      phonenumber: phoneError
    }));
  };
  const handleBackClick = () => {
    router.push(MYACCOUNT);
  };
  const handleEmailChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(event.target.value);
    setEmailTouched(true);
    const inputValue = event.target.value;
    const emailError =
      validateEmail(email) || validateRequiredField(inputValue);
    setErrors((prevErrors) => ({
      ...prevErrors,
      email: emailError,
    }));
  };



  const handleFormSubmit = (event: React.FormEvent) => {
    event.preventDefault();
  };
  const isMobile = useMediaQuery('(max-width:767px)');
  return (
    <>
      <SubHeader title={contact_us} />
      {/* <nav className="header-nav">
      </nav> */}
      {!isMobile ?<div className=" mx-auto p-6 bg-white shadow-lg rounded-lg flex mt-6" >
        {/* <div className="text-center m-2">
          Thank you for your interest in
          <i className="text-blue-500">Shopygram!</i>.We're always here to help
          you with any queries you may have. You can contact us in the following
          ways:
        </div> */}

        <form onSubmit={handleFormSubmit} className={styles.dashboard}>
          <Inputs
            type="text"
            placeholder='Name'
            label="Name"
            onChange={(e: ChangeEvent<HTMLInputElement>) => handleNameChange(e, 10)}
            className={styles.input}
            required
          />
          {nameTouched && errors.name && <p className="msRedColor">{errors.name}</p>}
          <br /><br />
          <Inputs
            label="Phone Number"
            placeholder='Phone Number'
            onChange={(e: ChangeEvent<HTMLInputElement>) => handlePhoneNumberChange(e, 10)}
            required
            className={styles.input}
          />
          {phoneNumberTouched && errors.phonenumber && <p className='msRedColor'>{errors.phonenumber}</p>}
          <br /><br />
          <Inputs
            type="email"
            placeholder='Email'
            label="Email"
            onChange={handleEmailChange}
            required
            className={styles.input}
          />
          {emailTouched && errors.email && <p className='msRedColor'>{errors.email}</p>}
          <br /><br />
          <Textareas label='Message' className={`${styles.input} ${styles.inputField}`} rows={5}/>
          <br /><br />
          <MSButton  type="submit"  className={`${styles.subButton} msSecondaryBgColor`} text="Submit"/>
          {/* <Button
            variant="contained"
            type="submit"
            className={`${styles.subButton} darkBgColor`}
            endIcon={<SendIcon />}
          >
            Submit
          </Button> */}
        </form>
        <div className="flex flex-col w-full lg:w-1/2 space-y-4 my-10">
        <h3 className="font-semibold">Brainbots Digital Pvt.Ltd</h3>
        <p>
          FL 1608, Floor 16, B Wing Khan Tower, Aqsa Masjid Rd, opp 24carat, jogeswari(W), Mumbai, Mumbai City.
          Maharashtra, India, 400102.
        </p>
        <p>+91 81695 65911</p>
        <p>support@myshopygram.com</p>
        <div className="align-items-center text-center">
          <InstagramIcon className="text-black-600" />
          <TwitterIcon className="text-black-600" />
          {/* <FileQuestionIcon className="text-gray-600" /> */}
        </div>
        <p className='text-center'>Thank you for Choosing Shopygram! We appreciate your business and look forward to serving you.</p>
      </div>
      </div>
       :
       <div className="py-0 px-5">
        <div className="text-center m-2">
          Thank you for your interest in
          <i className="text-blue-500">Shopygram!</i>.We're always here to help
          you with any queries you may have. You can contact us in the following
          ways:
        </div>

        <form onSubmit={handleFormSubmit} className={styles.dashboardMobile}>
          <Inputs
            type="text"
            placeholder='Name'
            label="Name"
            onChange={(e: ChangeEvent<HTMLInputElement>) => handleNameChange(e, 10)}
            className={styles.input}
            required
          />
          {nameTouched && errors.name && <p className="msRedColor">{errors.name}</p>}
          <br /><br />
          <Inputs
            label="Phone Number"
            placeholder='Phone Number'
            onChange={(e: ChangeEvent<HTMLInputElement>) => handlePhoneNumberChange(e, 10)}
            required
            className={styles.input}
          />
          {phoneNumberTouched && errors.phonenumber && <p className='msRedColor'>{errors.phonenumber}</p>}
          <br /><br />
          <Inputs
            type="email"
            placeholder='Email'
            label="Email"
            onChange={handleEmailChange}
            required
            className={styles.input}
          />
          {emailTouched && errors.email && <p className='msRedColor'>{errors.email}</p>}
          <br /><br />
          <Inputs
            label="Message"
            placeholder='Messege'
            className={styles.input}
          />
          <br /><br />
          <Button
            variant="contained"
            type="submit"
            className={`${styles.subButton} darkBgColor`}
            // endIcon={<SendIcon />}
          >
            Submit
          </Button>
        </form>
        <br />
        <div>
          <Grid container spacing={1}>
            
            <Grid item xs={11}>
              FL 1608, Floor 16, B Wing, Khan Tower, Aqsa Masjid Rd,Opp 24Carat,Jogeshwari(W), Mumbai, Mumbai City, Maharashtra, India, 400102
            </Grid>
            <Grid item xs={1}>
              {/* <PhoneIcon href="tel:+918169565911" /> */}
            </Grid>
            <Grid item xs={11}>
              <a title="Give me a call">+918169565911</a>
            </Grid>
            <Grid item xs={1}>
              {/* <EmailIcon /> */}
            </Grid>
            <Grid item xs={11}>
              <a href="support@myshopygram.com" title="Send me an email">
                support@myshopygram.com
              </a>
            </Grid>
          </Grid>
        </div>
        <div className={styles.details}>
          <a
            href="https://twitter.com/shopygram"
            target="_blank"
            className={styles.socialMediaIconContainer}
          >
            <TwitterIcon fontSize="large" />
          </a>
          <a
            href="https://instagram.com/myshopygram"
            target="_blank"
            className={styles.socialMediaIconContainer}
          >
            <InstagramIcon fontSize="large" />
          </a>
          <a href="/" target="_blank" className={styles.socialMediaIconContainer}>
            {/* <HelpSharpIcon fontSize="large" /> */}
          </a>
        </div>
        <p className="text-center">
          Thank you for choosing <i className="text-blue-500">Shopygram!</i>. We
          appreciate your business and look forward to serving you.
        </p>
        <div className="text-center" >
          &copy; ALL RIGHTS RESERVED
        </div>
      </div>}
      
    </>

  );
};

export default Contactus;
