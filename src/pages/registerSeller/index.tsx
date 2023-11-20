// "use client";
// import { Button, FormControl, FormHelperText } from '@mui/material';
// import TextField from '@mui/material/TextField';
// import React, { useState } from "react";
//
//

// "use client";
import Avatar from "@mui/material/Avatar";
import CameraAltIcon from "@mui/icons-material/CameraAlt";
import { useRouter } from "next/router";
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
  validateusername,
  validateshopname,
  validateFirstName,
  validateAddress,
  validateRoad,
  validatePincode,
} from "../../helpers/formValidation";
import { useState } from "react";
import { FormControl } from "@mui/material";

const registerSeller: React.FC = () => {
  const router = useRouter();
  const [formData, setFormData] = useState<{
    username: string;
    shopname: String;
    pincode: string;
    message: string;
    Road: string;
    firstname: string;
    phone: string;
    city: string;
  }>({
    username: "",
    shopname: "",
    firstname: "",
    phone: "",
    pincode: "",
    message: "",
    Road: "",
    city: "",
  });
  const [formErrors, setFormErrors] = useState<{
    shopname: string;
    username: string;
    firstname: string;
    phone: string;
    pincode: string;
    message: string;
    Road: string;
    city: string;
  }>({
    firstname: "",
    phone: "",
    pincode: "",
    message: "",
    username: "",
    shopname: "",
    Road: "",
    city: "",
  });

  const handleBackClick = () => {
    //back navigation for myaccount page
    router.back();
  };

  const handleInputChange = (key: string, value: any) => {
    const newFormData = { ...formData, [key]: value };
    setFormData(newFormData);
    let errorMessage = "";
    if (key === "firstname") {
      errorMessage = validateFirstName(value);
    }
    if (key === "username") {
      errorMessage = validateusername(value);
    }
    if (key === "shopname") {
      errorMessage = validateshopname(value);
    }
    if (key === "Address") {
      errorMessage = validateAddress(value);
    }
    if (key === "Road") {
      errorMessage = validateRoad(value);
    }
    if (key === "Area") {
      errorMessage = validateAddress(value);
    }
    if (key === "Pincode") {
      errorMessage = validatePincode(value);
    }
    if (key === "State") {
      //   errorMessage = validateFirstName(value);
    }
    if (key === "City") {
      errorMessage = validateFirstName(value);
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
      <Header title=" Register as a Seller" onBackClick={handleBackClick} />
      <Avatar className={style.avatar} src="/broken-image.jpg" />
      <form onSubmit={handleSubmit} className={styles.main}>
        <FormControl>
          <TextField
            label="User Name"
            className={styles.field}
            required
            value={formData.username}
            onChange={(e) => handleInputChange("username", e.target.value)}
            error={!!formErrors.username}
            helperText={formErrors.username}
            variant="outlined"
            style={{ borderColor: formErrors.username ? "red" : "" }}
          />
        </FormControl>
        <br />
        <FormControl>
          <TextField
            label="Shop name"
            className={styles.field}
            required
            value={formData.shopname}
            onChange={(e) => handleInputChange("shopname", e.target.value)}
            error={!!formErrors.shopname}
            helperText={formErrors.shopname}
            variant="outlined"
            style={{ borderColor: formErrors.shopname ? "red" : "" }}
          />
        </FormControl>
        <br />
        <FormControl>
          <TextField
            label="shop description"
            rows={3}
            className={styles.field}
            required
            value={formData.message}
            onChange={(e) => handleInputChange("message", e.target.value)}
            error={!!formErrors.message}
            helperText={formErrors.message}
            variant="outlined"
            style={{ borderColor: formErrors.message ? "red" : "" }}
            multiline
          />
        </FormControl>
        <br />
        <FormControl>
          <TextField
            label="Address"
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
            label="Road"
            className={styles.field}
            required
            value={formData.Road}
            onChange={(e) => handleInputChange("Road", e.target.value)}
            error={!!formErrors.Road}
            helperText={formErrors.Road}
            variant="outlined"
            style={{ borderColor: formErrors.Road ? "red" : "" }}
          />
        </FormControl>
        <br />
        <FormControl>
          <TextField
            label="Area"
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
            label="Pincode"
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
            label="State"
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
            label="city"
            className={styles.field}
            required
            value={formData.city}
            onChange={(e) => handleInputChange("city", e.target.value)}
            error={!!formErrors.city}
            helperText={formErrors.city}
            variant="outlined"
            style={{ borderColor: formErrors.city ? "red" : "" }}
          />
        </FormControl>
        <br />

        <Button
          variant="contained"
          type="submit"
          className={`${style.subButton} darkBgColor`}
          disabled={!!Object.values(formErrors).find((error) => error)}
        >
          Next
        </Button>
      </form>
      <br />
    </>
  );
};

export default registerSeller;
