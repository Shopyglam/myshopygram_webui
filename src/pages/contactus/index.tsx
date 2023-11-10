import { ChangeEvent, useState } from "react";
import {
  validateRequiredField,
  validateEmail,
  validateNumberLimit,
  validateOnlyNumbers,
  validateCharactersLimit,
} from "../../helpers/formValidation";
// import TextField from "@mui/material/TextField";
import Inputs from "../../component/input"
import Textareas from "../../component/textarea";
import styles from "./style.module.css";
import SubHeader from "../../component/subheader";
import { goBack } from "../../helpers/utilityFunctions";
import Grid from "@mui/material/Grid";
import LocationOnSharpIcon from "@mui/icons-material/LocationOnSharp";
import LocalPhoneIcon from "@mui/icons-material/LocalPhone";
import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import TwitterIcon from "@mui/icons-material/Twitter";
import InstagramIcon from "@mui/icons-material/Instagram";
import HelpSharpIcon from "@mui/icons-material/HelpSharp";
import style from "./style.module.css";
import { MSButton } from "../../component/button";

const YourComponent = () => {
  const [name, setName] = useState("");
  const [nameTouched, setNameTouched] = useState(false);
  const [phonenumber, setPhoneNumber] = useState("");
  const [phoneNumberTouched, setPhoneNumberTouched] = useState(false);
  const [email, setEmail] = useState("");
  const [emailTouched, setEmailTouched] = useState(false);
  const [message ,setMessage] = useState("");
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
    const nameError =
      validateCharactersLimit(inputValue, limit) ||
      validateRequiredField(inputValue);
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
    const phoneError =
      validateNumberLimit(inputValue, 10) ||
      validateRequiredField(phonenumber) ||
      validateOnlyNumbers(phonenumber);
    setErrors((prevErrors) => ({
      ...prevErrors,
      phonenumber: phoneError,
    }));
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

    console.log("Name:", name);
    console.log("Phone Number:", phonenumber);
    console.log("Email:", email);
    console.log("Message:", message);
  };

  return (
    <>
      <SubHeader title=" Contact-us" onBackClick={goBack} />
      <div className="text-center m-2 ">
        Thank you for your interest in
        <i className="text-blue-500">Shopygram!</i>.We're always here to help
        you with any queries you may have. You can contact us in the following
        ways:
      </div>
      <form onSubmit={handleFormSubmit} className={styles.dashboard}>
        <Inputs
          type="text"
          label="Name"
          value={name}
          onChange={(e: ChangeEvent<HTMLInputElement>) =>
            handleNameChange(e, 30)
          }
          required
          className={styles.input}
        />
        {nameTouched && errors.name && (
          <p className="msRedColor">{errors.name}</p>
        )}
        <br />
        <br />
        <Inputs
          type="number"
          label="Phone Number"
          value={phonenumber}
          onChange={(e: ChangeEvent<HTMLInputElement>) =>
            handlePhoneNumberChange(e, 10)
          }
          required
          className={styles.input}
        />
        {phoneNumberTouched && errors.phonenumber && (
          <p className="msRedColor">{errors.phonenumber}</p>
        )}
        <br />
        <br />
        <Inputs
          type="email"
          label="Email"
          value={email}
          onChange={handleEmailChange}
          required
          className={styles.input}
        />
        {emailTouched && errors.email && (
          <p className="msRedColor">{errors.email}</p>
        )}
        <br />
        <br />
        <Textareas
          type="text"
          required
          className={styles.input}
          label="Message"
          value={message}
          onChange={handleMessageChange}
          multiline
          rows={4}
        />
         {messageTouched && errors.message && (
          <p className="msRedColor">{errors.message}</p>
        )}
        <br />
        <br />
        <MSButton text="Submit" color="msSecondaryBgColor" size="large"/>
      </form>
      <br />

      <div>
        <Grid container spacing={2}>
          <Grid item xs={1}>
            <LocationOnSharpIcon />]
            []
          </Grid>
          <Grid item xs={11}>
            FL 1608, Floor 16, B Wing, Khan Tower, Aqsa Masjid Rd,Opp
            24Carat,Jogeshwari(W), Mumbai, Mumbai City, Maharashtra, India,
            400102
          </Grid>
          <Grid item xs={1}>
            <LocalPhoneIcon href="tel:+918169565911" />
          </Grid>
          <Grid item xs={11}>
            <a title="Give me a call">+918169565911</a>
          </Grid>
          <Grid item xs={1}>
            <EmailOutlinedIcon />
          </Grid>
          <Grid item xs={11}>
            <a href="support@myshopygram.com" title="Send me an email">
              support@myshopygram.com
            </a>
          </Grid>
        </Grid>
      </div>
      <div className={style.details}>
        <a
          href="https://twitter.com/shopygram"
          target="_blank"
          className={style.socialMediaIconContainer}
        >
          <TwitterIcon fontSize="large" />
        </a>
        <a
          href="https://instagram.com/myshopygram"
          target="_blank"
          className={style.socialMediaIconContainer}
        >
          <InstagramIcon fontSize="large" />
        </a>
        <a href="/" target="_blank" className={style.socialMediaIconContainer}>
          <HelpSharpIcon fontSize="large" />
        </a>
      </div>
      <p className="text-center">
        Thank you for choosing <i className="text-blue-500">Shopygram!</i>. We
        appreciate your business and look forward to serving you.
      </p>
      <div className="text-center">&copy; ALL RIGHTS RESERVED</div>
    </>
  );
};

export default YourComponent;