"use client";
import { MYACCOUNT } from "../../core/routes"
import { useRouter } from 'next/router';
import styles from "../sample.module.scss";
import Header from "../../component/subsHeader";
import style from "./style.module.css";
import TextField from "@mui/material/TextField";
import SendIcon from "@mui/icons-material/Send";
import Button from "@mui/material/Button";
import PhoneIcon from "@mui/icons-material/Phone";
import EmailIcon from "@mui/icons-material/Email";
import TwitterIcon from "@mui/icons-material/Twitter";
import InstagramIcon from "@mui/icons-material/Instagram";
import LocationOnSharpIcon from "@mui/icons-material/LocationOnSharp";
import HelpSharpIcon from "@mui/icons-material/HelpSharp";
import Grid from "@mui/material/Grid";
import {
  validateEmail,
  validateMessage,
  validatePhoneNumber,
  validateRequiredField,
} from "../../helpers/formValidation";
import { useState } from "react";
import { FormControl } from "@mui/material";
import Inputs from "../../component/Input";

const Form: React.FC = () => {
  const router = useRouter();
  const [formData, setFormData] = useState<{
    email: string;
    message: string;
    firstname: string;
    phone: string;
  }>({ firstname: "", phone: "", email: "", message: "" });

  const [formErrors, setFormErrors] = useState<{
    firstname: string;
    phone: string;
    email: string;
    message: string;
  }>({ firstname: "", phone: "", email: "", message: "" });

  const handleBackClick = () => {
    // back navigation for myaccount page
    router.push(MYACCOUNT);
  };

  const handleInputChange = (key: string, value: any) => {
    const newFormData = { ...formData, [key]: value };
    setFormData(newFormData);
    let errorMessage = "";

    if (key === "firstname") {
      errorMessage = validateRequiredField(value);
    }
    if (key === "phone") {
      errorMessage = validatePhoneNumber(value);
    }
    if (key === "email") {
      errorMessage = validateEmail(value);
    }
    if (key === "message") {
      errorMessage = validateMessage(value);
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
      <nav className="header-nav">
        <Header title=" Contact-us" onBackClick={handleBackClick} />
      </nav>

      <div className="py-0 px-5">
        <div className="text-center m-2">
          Thank you for your interest in
          <i className="text-blue-500">Shopygram!</i>.We're always here to help
          you with any queries you may have. You can contact us in the following
          ways:
        </div>

        <form onSubmit={handleSubmit} className={styles.main}>
          <FormControl>
            <TextField
              label="First Name"
              className={`${styles.field} border ${formErrors.firstname ? 'border-red-500' : ''}`}
              required
              value={formData.firstname}
              onChange={(e) => handleInputChange("firstname", e.target.value)}
              error={!!formErrors.firstname}
              helperText={formErrors.firstname}
              variant="outlined"
            />
          </FormControl>
          <br />
          <FormControl>
            <TextField
              label="Phone"
              className={`${styles.field} border ${formErrors.phone ? 'border-red-500' : ''}`}
              required
              value={formData.phone}
              onChange={(e: { target: { value: any; }; }) => handleInputChange("phone", e.target.value)}
              error={!!formErrors.phone}
              helperText={formErrors.phone}
              variant="outlined"
            />
          </FormControl>
          <br />
          <FormControl>
            <TextField
              label="Email"
              className={`${styles.field} border ${formErrors.email ? 'border-red-500' : ''}`}
              required
              value={formData.email}
              onChange={(e: { target: { value: any; }; }) => handleInputChange("email", e.target.value)}
              error={!!formErrors.email}
              helperText={formErrors.email}
              variant="outlined"
            />
          </FormControl>
          <br />
          <FormControl>
            <TextField
              label="messege"
              rows={3}
              className={`${styles.field} border ${formErrors.message ? 'border-red-500' : ''}`}
              required
              value={formData.message}
              onChange={(e) => handleInputChange("message", e.target.value)}
              error={!!formErrors.message}
              helperText={formErrors.message}
              variant="outlined"
              multiline
            />
          </FormControl>
          <br />
          <Button
            variant="contained"
            type="submit"
            className={`${style.subButton} darkBgColor`}
            endIcon={<SendIcon />}
            disabled={!!Object.values(formErrors).find((error) => error)}
          >
            Submit
          </Button>
        </form>
        <br />
        <div>
          <Grid container spacing={2}>
            <Grid item xs={1}>
              <LocationOnSharpIcon />
            </Grid>
            <Grid item xs={11}>
              FL 1608, Floor 16, B Wing, Khan Tower, Aqsa Masjid Rd,Opp 24Carat,Jogeshwari(W), Mumbai, Mumbai City, Maharashtra, India, 400102
            </Grid>
            <Grid item xs={1}>
              <PhoneIcon href="tel:+918169565911" />
            </Grid>
            <Grid item xs={11}>
              <a title="Give me a call">+918169565911</a>
            </Grid>
            <Grid item xs={1}>
              <EmailIcon />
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
        <div className="text-center" >
          &copy; ALL RIGHTS RESERVED
        </div>
      </div>
    </>
  );
};

export default Form;
