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

  return (
    <>
      <SubHeader title={contact_us} />
      {/* <nav className="header-nav">
      </nav> */}
      <div className=" mx-auto p-6 bg-white shadow-lg rounded-lg flex mt-6" >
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
    </>


  );
};

export default Contactus;




// export default function Component() {
//   return (
//     <div className="max-w-4xl mx-auto p-6 bg-white shadow-lg rounded-lg flex">
//       <div className="flex flex-col w-full lg:w-1/2 space-y-4 pr-8">
//         <Inputs placeholder="Name" />
//         <Inputs placeholder="Email ID" type="email" />
//         <Inputs placeholder="Phone No" />
//         {/* <Textarea placeholder="Your message" /> */}
//         <MSButton className="bg-blue-600 text-white w-32" text="Submit"/>
//       </div>
//       <div className="flex flex-col w-full lg:w-1/2 space-y-4">
//         <h3 className="font-semibold">Brainbots Digital Pvt.Ltd</h3>
//         <p>
//           FL 1608, Floor 16, B Wing Khan Tower, Aqsa Masjid Rd, opp 24carat, jogeswari(W), Mumbai, Mumbai City.
//           Maharashtra, India, 400102
//         </p>
//         <p>+91 81695 65911</p>
//         <p>support@myshopygram.com</p>
//         <div className="flex space-x-3">
//           <InstagramIcon className="text-gray-600" />
//           <TwitterIcon className="text-gray-600" />
//           <FileQuestionIcon className="text-gray-600" />
//         </div>
//         <p>Thank you for Choosing Shopygram! We appreciate your business and look forward to serving you</p>
//       </div>
//     </div>
//   )
// }

// function FileQuestionIcon(props:any) {
//   return (
//     <svg
//       {...props}
//       xmlns="http://www.w3.org/2000/svg"
//       width="24"
//       height="24"
//       viewBox="0 0 24 24"
//       fill="none"
//       stroke="currentColor"
//       strokeWidth="2"
//       strokeLinecap="round"
//       strokeLinejoin="round"
//     >
//       <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
//       <path d="M10 10.3c.2-.4.5-.8.9-1a2.1 2.1 0 0 1 2.6.4c.3.4.5.8.5 1.3 0 1.3-2 2-2 2" />
//       <path d="M12 17h.01" />
//     </svg>
//   )
// }


// function InstagramIcon(props:any) {
//   return (
//     <svg
//       {...props}
//       xmlns="http://www.w3.org/2000/svg"
//       width="24"
//       height="24"
//       viewBox="0 0 24 24"
//       fill="none"
//       stroke="currentColor"
//       strokeWidth="2"
//       strokeLinecap="round"
//       strokeLinejoin="round"
//     >
//       <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
//       <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
//       <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
//     </svg>
//   )
// }


// function TwitterIcon(props:any) {
//   return (
//     <svg
//       {...props}
//       xmlns="http://www.w3.org/2000/svg"
//       width="24"
//       height="24"
//       viewBox="0 0 24 24"
//       fill="none"
//       stroke="currentColor"
//       strokeWidth="2"
//       strokeLinecap="round"
//       strokeLinejoin="round"
//     >
//       <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
//     </svg>
//   )
// }
