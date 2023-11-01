import Divider from "@mui/material/Divider";
import style from "./style.module.css";
import SendIcon from "@mui/icons-material/Send";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import Button from "@mui/material/Button";
import PhoneIcon from "@mui/icons-material/Phone";
import EmailIcon from "@mui/icons-material/Email";
import TwitterIcon from "@mui/icons-material/Twitter";
import InstagramIcon from "@mui/icons-material/Instagram";
import LocationOnSharpIcon from "@mui/icons-material/LocationOnSharp";
import HelpSharpIcon from "@mui/icons-material/HelpSharp";
import Inputs from "../../component/input";
import Textareas from "../../component/textarea";
import Grid from "@mui/material/Grid";
import Box from "@mui/material/Box";
import { styled } from "@mui/material/styles";
import { useState } from "react";

const FormComponent = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [errors, setErrors]: any = useState({});

  const handleInputChange = (e: { target: { id: any; value: any } }) => {
    const { id, value } = e.target;
    setFormData({
      ...formData,
      [id]: value,
    });
  };

  const validateForm = () => {
    const newErrors: any = {};

    if (formData.name.length > 20 || !/^[A-Za-z\s]*$/.test(formData.name)) {
      newErrors.name =
        "Name should be max 20 characters and contain only letters and spaces.";
    }

    if (
      formData.email.length > 250 ||
      !/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,4}$/.test(formData.email)
    ) {
      newErrors.email = "Invalid email format or exceeds 250 characters.";
    }

    if (formData.phone.length > 10 || !/^\d{10}$/.test(formData.phone)) {
      newErrors.phone = "Invalid phone number format (10 digits allowed).";
    }

    if (
      formData.message.length > 250 ||
      /[^A-Za-z0-9\s.,!?'"()]/.test(formData.message)
    ) {
      newErrors.message =
        "Message should be max 250 characters and contain only alphanumeric characters and common punctuation.";
    }

    setErrors(newErrors);

    // Return true if there are no errors, indicating a valid form
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: { preventDefault: () => void }) => {
    e.preventDefault();

    if (validateForm()) {
      // Form is valid, you can proceed with form submission or any other action
      console.log("Form data:", formData);
    } else {
      // Form is invalid, do not submit or show an error message
      console.log("Form contains errors.");
    }
  };
  return (
    <span>
      <nav className="header-nav">
        <h2>
          <ChevronLeftIcon style={{ marginBottom: "-4px" }} />
          Contact-us
        </h2>
      </nav>
      <Divider />
      <div style={{ textAlign: "center", margin: "10px 0px" }} className="uppercase">
        Thank you for your interest in
        <i style={{ color: "blue" }}>Shopygram!</i>.We're always here to help
        you with any queries you may have. You can contact us in the following
        ways:
      </div>

      <form onSubmit={handleSubmit}>
        <div>
          <div className={style.formGroup}>
            <span>
              Name<span className={style.validation}>*</span>
            </span>
            <Inputs
              type="name"
              id="name"
              name="name"
              placeholder="Name"
              variant="outlined"
              className={style.inputField}
              value={formData.name}
              onChange={handleInputChange}
            />
            {errors.name && <p className={style.validation}>{errors.name}</p>}
          </div>
          <div className={style.formGroup}>
            <span>
              Email<span className={style.validation}>*</span>
            </span>
            <Inputs
              name="email"
              id="email"
              placeholder="Email"
              variant="outlined"
              className={style.inputField}
              value={formData.email}
              onChange={handleInputChange}
            />

            {errors.email && <p className={style.error}>{errors.email}</p>}
          </div>
          <div className={style.formGroup}>
            <span>
              Phone Number<span className={style.validation}>*</span>
            </span>
            <Inputs
              id="phone"
              name="phone"
              placeholder="Phone Number"
              variant="outlined"
              className={style.inputField}
              value={formData.phone}
              onChange={handleInputChange}
            />
            {errors?.phone && <p className={style.error}>{errors.phone}</p>}
          </div>
          <div className={style.formGroup}>
            <span>
              Message<span className={style.validation}>*</span>
            </span>
            <Textareas
              id="Message"
              placeholder="Message"
              variant="outlined"
              name="message"
              className={style.inputField}
              value={formData.message}
              onChange={handleInputChange}
            />
          </div>
          <Button
            type="submit"
            variant="contained"
            className={`${style.subButton} darkBgColor`}
            endIcon={<SendIcon />}
          >
            Submit
          </Button>
        </div>
      </form>
      <br />
      <div>
        <Grid container spacing={2}>
          <Grid item xs={1}>
            <LocationOnSharpIcon />
          </Grid>
          <Grid item xs={11}>
            12, Level 2, Dewan Center, Jogeshwari West, Mumbai 400102.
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
      <p style={{ textAlign: "center" }}>
        Thank you for choosing <i style={{ color: "blue" }}>Shopygram!</i>. We
        appreciate your business and look forward to serving you.
      </p>
      <div style={{ textAlign: "center" }} className="copyright">
        &copy; ALL RIGHTS RESERVED
      </div>

    </span>
  );
};

export default FormComponent;
function setErrors(newErrors: {}) {
  throw new Error("Function not implemented.");
}
