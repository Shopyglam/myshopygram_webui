import React, { ChangeEvent } from "react";
import Avatar from "@mui/material/Avatar";
import CameraAltIcon from "@mui/icons-material/CameraAlt";
import { useRouter } from "next/router";
import styles from "../../../pages/seller/registration/style.module.css";
import Header from "../../../component/subheader/index";
import Inputs from "../../../component/input";
import {
  validateBirthDate,
  validateCharactersAllowed,
  validateEmail,
  validateNumberLimit,
  validateOnlyNumbers,
  validateRequiredField,
} from "../../../helpers/formValidation";
import { useState } from "react";
import { FormControl } from "@mui/material";
import { MSButton } from "../../../component/button";

export default function UserProfile() {
  const router = useRouter();
  const [userNameTouched, setUserNameTouched] = useState(false);
  const [formData, setFormData] = useState({
    username: "",
    firstname: "",
    lastname: "",
    email: "",
    number: "",
    DateOfBirth: "",
  });

  const [formErrors, setFormErrors] = useState({
    firstname: "",
    username: "",
    lastname: "",
    email: "",
    number: "",
    DateOfBirth: "",
  });
  const handleBackClick = () => {
    router.back();
  };
  const handleInputChange = (key: string, value: string, limit?: number) => {
    setUserNameTouched(true);
    setFormData((prevData) => ({ ...prevData, [key]: value }));
    let errorMessage = "";

    if (key === "username") {
      errorMessage = validateRequiredField(value);
    }
    if (key === "firstname") {
      errorMessage =
        validateRequiredField(value) || validateCharactersAllowed(value);
    }
    if (key === "lastname") {
      errorMessage =
        validateRequiredField(value) || validateCharactersAllowed(value);
    }
    if (key === "email") {
      errorMessage = validateRequiredField(value) || validateEmail(value);
    }
    if (key === "number") {
      errorMessage =
        validateNumberLimit(value, limit || 10) ||
        validateRequiredField(value) ||
        validateOnlyNumbers(value);
    }
    if (key === "DateOfBirth") {
      errorMessage =
        validateRequiredField(value) ||
        validateBirthDate(value);
    }
    setFormErrors({ ...formErrors, [key]: errorMessage });
  };
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData) {
      // console.log("Form", formData);
    }
  };
  return (
    <>
      <Header title="My Profile" onBackClick={handleBackClick} />
      <Avatar className={`${styles.avatar}`} src="/broken-image.jpg">
        <CameraAltIcon />
      </Avatar>
      <form onSubmit={handleSubmit} className="mt-4 w-full ">
        <FormControl className="w-full">
          <Inputs
            label="User Name*"
            className={`${styles.field} w-full`}
            onChange={(e) => handleInputChange("username", e.target.value)}
            variant="outlined"
          />
          {userNameTouched && formErrors.username && (
            <p className="msRedColor">{formErrors.username}</p>
          )}
          <br />
          <Inputs
            label="First Name*"
            className={styles.field}
            onChange={(e) => handleInputChange("firstname", e.target.value)}
            variant="outlined"
          />
          {userNameTouched && formErrors.firstname && (
            <p className="msRedColor">{formErrors.firstname}</p>
          )}
          <br />
          <Inputs
            label="Last Name*"
            className={styles.field}
            onChange={(e) => handleInputChange("lastname", e.target.value)}
            variant="outlined"
          />
          {userNameTouched && formErrors.lastname && (
            <p className="msRedColor">{formErrors.lastname}</p>
          )}
          <br />
          <Inputs
            label="Email*"
            onChange={(e) => handleInputChange("email", e.target.value)}
            type="email"
          />
          {userNameTouched && formErrors.email && (
            <p className="msRedColor">{formErrors.email}</p>
          )}
          <br />
          <Inputs
            label="Phone Number*"
            onChange={(e) => handleInputChange("number", e.target.value, 10)}
            type="number"
          />
          {userNameTouched && formErrors.number && (
            <p className="msRedColor">{formErrors.number}</p>
          )}
          <br />
          <Inputs
            label="Date Of Birth YYYY-MM-DD"
            onChange={(e) => handleInputChange("DateOfBirth", e.target.value)}
          />
          {userNameTouched && formErrors.DateOfBirth && (
            <p className="msRedColor">{formErrors.DateOfBirth}</p>
          )}
        </FormControl>
        <MSButton
          className={`${styles.subButton} w-full mt-5 rounded-full`}
          text="Save"
          color="msSecondaryBgColor"
          disabled={Object.values(formData).some(
            (value) => value.trim() === ""
          ) || !!Object.values(formErrors).find((error) => error)}
          type="submit"
        />
      </form>
      <br />
      <br />
    </>
  );
}
