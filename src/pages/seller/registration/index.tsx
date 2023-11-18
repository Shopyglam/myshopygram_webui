import React from "react";
import { Container } from "@mui/material";
import Avatar from "@mui/material/Avatar";
import CameraAltIcon from "@mui/icons-material/CameraAlt";
import { useRouter } from "next/router";
import styles from "../../../pages/sample.module.scss";
import Header from "../../../component/subheader/index";
import Inputs from "../../../component/input";

import {
  //   validateusername,
  //   validateshopname,
  //   validateFirstName,
  //   validateAddress,
  //   validateRoad,
  //   validatePincode,
  validateRequiredField,
} from "../../../helpers/formValidation";
import { useState } from "react";
import { FormControl } from "@mui/material";
import { MSButton } from "../../../component/button";

export default function SellerRegistration() {
  const router = useRouter();
  const [userNameTouched, setUserNameTouched] = useState(false);
  const [formData, setFormData] = useState({
    username: "",
    shopname: "",
    Area: "",
    Pincode: "",
    message: "",
    Road: "",
    city: "",
    Address: "",
    state: "",
  });

  const [formErrors, setFormErrors] = useState({
    shopname: "",
    username: "",
    Area: "",
    Pincode: "",
    message: "",
    Address: "",
    Road: "",
    city: "",
    state: "",
  });
  const handleBackClick = () => {
    router.back();
  };
  const handleInputChange = (key: string, value: any) => {
    console.log(formData);
    setUserNameTouched(true);
    setFormData((prevData) => ({ ...prevData, [key]: value }));
    let errorMessage = "";

    if (key === "firstname") {
      //     errorMessage = validateFirstName(value);
      errorMessage = validateRequiredField(value);
    }
    if (key === "username") {
      //     errorMessage = validateusername(value);
      errorMessage = validateRequiredField(value);
    }
    if (key === "shopname") {
      //     errorMessage = validateshopname(value);
      errorMessage = validateRequiredField(value);
    }
    if (key === "Address") {
      //     errorMessage = validateAddress(value);
      errorMessage = validateRequiredField(value);
    }
    if (key === "Road") {
      //     errorMessage = validateRoad(value);
      errorMessage = validateRequiredField(value);
    }
    if (key === "Area") {
      //     errorMessage = validateAddress(value);
      errorMessage = validateRequiredField(value);
    }
    if (key === "Pincode") {
      //     errorMessage = validatePincode(value);
      errorMessage = validateRequiredField(value);
    }
    if (key === "state") {
      //     //   errorMessage = validateFirstName(value);
      errorMessage = validateRequiredField(value);
    }
    if (key === "city") {
      //     errorMessage = validateFirstName(value);
      errorMessage = validateRequiredField(value);
    }
    if (key === "message") {
      //     errorMessage = validateFirstName(value);
      errorMessage = validateRequiredField(value);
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
      <Avatar className={`${styles.avatar}`} src="/broken-image.jpg" >
        <CameraAltIcon/>
      </Avatar>
      <form onSubmit={handleSubmit} className="mt-4 w-full ">
        <FormControl className="w-full">
          <Inputs
            label="User Name*"
            className={`${styles.field} w-full`}
            onChange={(e) => handleInputChange("username", e.target.value)}
            // value={formData.shopname}
            // error={!!formErrors.username}
            // helperText={formErrors.username}
            variant="outlined"
            // style={{ borderColor: formErrors.username ? "red" : "" }}
          />

          {userNameTouched && formErrors.username && (
            <p className="msRedColor">{formErrors.username}</p>
          )}
          <br />
          <Inputs
            label="Shop name*"
            className={styles.field}
            onChange={(e) => handleInputChange("shopname", e.target.value)}
            variant="outlined"
          />
          {userNameTouched && formErrors.shopname && (
            <p className="msRedColor">{formErrors.shopname}</p>
          )}
          <br />
          <Inputs
            label="shop description*"
            // rows={3}
            className={styles.field}
            onChange={(e) => handleInputChange("message", e.target.value)}
            variant="outlined"
          />
          {userNameTouched && formErrors.message && (
            <p className="msRedColor">{formErrors.message}</p>
          )}
          <br />
          <Inputs
            label="Address*"
            onChange={(e) => handleInputChange("Address", e.target.value)}
            // className={`${styles.field} border ${formErrors.Address ? 'border-red-500' : ''}`}
          />
          {userNameTouched && formErrors.Address && (
            <p className="msRedColor">{formErrors.Address}</p>
          )}
          <br />

          <Inputs
            label="Road*"
            onChange={(e) => handleInputChange("Road", e.target.value)}
          />
          {userNameTouched && formErrors.Road && (
            <p className="msRedColor">{formErrors.Road}</p>
          )}
          <br />
          <Inputs
            label="Area*"
            onChange={(e) => handleInputChange("Area", e.target.value)}
          />
          {userNameTouched && formErrors.Area && (
            <p className="msRedColor">{formErrors.Area}</p>
          )}
          <br />
          <Inputs
            label="Pincode"
            onChange={(e) => handleInputChange("Pincode", e.target.value)}
          />
          {userNameTouched && formErrors.Pincode && (
            <p className="msRedColor">{formErrors.Pincode}</p>
          )}
          <br />
          <Inputs
            label="State*"
            onChange={(e) => handleInputChange("state", e.target.value)}
          />
          {userNameTouched && formErrors.state && (
            <p className="msRedColor">{formErrors.state}</p>
          )}
          <br />
          <Inputs
            label="city*"
            onChange={(e) => handleInputChange("city", e.target.value)}
          />
          {userNameTouched && formErrors.city && (
            <p className="msRedColor">{formErrors.city}</p>
          )}
        </FormControl>
        <MSButton
          className={`${styles.subButton} w-full mt-5 rounded-full`}
          text="Next"
          color="msSecondaryBgColor"
          disabled={Object.values(formData).some(
            (value) => value.trim() === ""
          )}
          type="submit"
        />
      </form>
      <br />
      <br />
    </>
  );
}
