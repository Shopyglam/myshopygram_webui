import React, { useState } from "react";
import { FormControl, Grid } from "@mui/material";
import Inputs from "../../../components/input/page";
import { MSButton } from "../../../components/button/page";
import styles from "../../../pages/seller/registration/style.module.css";
import {
  validateCharactersAllowed,
  validateCharactersLimit,
  validateNumberLimit,
  validateOnlyCharacters,
  validateOnlyNumbers,
  validateRequiredField,
} from "../../../helpers/formValidation";
import SubHeader from "../../../components/subheader/page";
import { accountAddress } from "../../../core/constant";

export default function Address() {
  const [myData, setMyData] = useState(false);
  const toggleOtherAddress = (value: any) => {
    setMyData(value);
  };
  const [userNameTouched, setUserNameTouched] = useState(false);
  const [formData, setFormData] = useState({
    username: "",
    Address: "",
    Road: "",
    Area: "",
    Pincode: "",
    State: "",
    City: "",
    number: "",
    otheraddress: "",
  });

  const [formErrors, setFormErrors] = useState({
    Address: "",
    username: "",
    Road: "",
    Area: "",
    Pincode: "",
    State: "",
    City: "",
    number: "",
    otheraddress: "",
  });
  const handleInputChange = (key: string, value: string, limit?: number) => {
    setUserNameTouched(true);
    setFormData((prevData) => ({ ...prevData, [key]: value }));
    let errorMessage = "";

    if (key === "username") {
      errorMessage = validateRequiredField(value) || validateCharactersAllowed(value);
    }
    if (key === "Address") {
      errorMessage = validateRequiredField(value);
    }
    if (key === "Road") {
      errorMessage = validateRequiredField(value);
    }
    if (key === "Area") {
      errorMessage = validateRequiredField(value);
    }
    if (key === "Pincode") {
      errorMessage = validateRequiredField(value) || validateOnlyNumbers(value);
    }
    if (key === "number") {
      errorMessage =
        validateRequiredField(value) ||
        validateOnlyNumbers(value) ||
        validateCharactersLimit(value, limit || 10);
    }
    if (key === "State") {
      errorMessage =
        validateRequiredField(value) || validateOnlyCharacters(value);
    }
    if (key === "City") {
      errorMessage =
        validateRequiredField(value) || validateOnlyCharacters(value);
    }
    if (key === "otheraddress") {
      errorMessage = validateRequiredField(value);
    }
    setFormErrors({ ...formErrors, [key]: errorMessage });
  };
  function handleSubmit() {}
  return (
    <>
      <SubHeader title={accountAddress}/>
      <form onSubmit={handleSubmit} className="mt-4 w-full ">
        <FormControl className="w-full">
          <Inputs
            placeholder="Full Name"
            label="Full Name*"
            className={`${styles.field} w-full`}
            onChange={(e) => handleInputChange("username", e.target.value)}
            variant="outlined"
          />
          {userNameTouched && formErrors.username && (
            <p className="msRedColor">{formErrors.username}</p>
          )}
          <br />
          <Inputs
            placeholder="Phone Number"
            label="Phone Number*"
            onChange={(e) => handleInputChange("number", e.target.value, 10)}
            type="number"
          />
          {userNameTouched && formErrors.number && (
            <p className="msRedColor">{formErrors.number}</p>
          )}
          <br />
          <Inputs
            placeholder="Address"
            label="Address*"
            className={styles.field}
            onChange={(e) => handleInputChange("Address", e.target.value)}
            variant="outlined"
          />
          {userNameTouched && formErrors.Address && (
            <p className="msRedColor">{formErrors.Address}</p>
          )}
          <br />
          <Inputs
            placeholder="Road"
            label="Road*"
            className={styles.field}
            onChange={(e) => handleInputChange("Road", e.target.value)}
            variant="outlined"
          />
          {userNameTouched && formErrors.Road && (
            <p className="msRedColor">{formErrors.Road}</p>
          )}
          <br />
          <Inputs
            placeholder="Area"
            label="Area*"
            onChange={(e) => handleInputChange("Area", e.target.value)}
          />
          {userNameTouched && formErrors.Area && (
            <p className="msRedColor">{formErrors.Area}</p>
          )}
          <br />
          <Inputs
            placeholder="Pincode"
            label="Pincode*"
            onChange={(e) => handleInputChange("Pincode", e.target.value, 10)}
            type="number"
          />
          {userNameTouched && formErrors.Pincode && (
            <p className="msRedColor">{formErrors.Pincode}</p>
          )}
          <br />
          <Inputs
            placeholder="City"
            label="City*"
            onChange={(e) => handleInputChange("City", e.target.value)}
            readonly={true}
          />
          {userNameTouched && formErrors.City && (
            <p className="msRedColor">{formErrors.City}</p>
          )}
          <br />
          <Inputs
            placeholder="State"
            label="State*"
            onChange={(e) => handleInputChange("State", e.target.value)}
            readonly={true}
          />
          {userNameTouched && formErrors.State && (
            <p className="msRedColor">{formErrors.State}</p>
          )}
          <br />
          

          {myData ? (
            <>
              <Inputs
                placeholder="Other Address Type"
                label="Other Address Type*"
                onChange={(e) =>
                  handleInputChange("otheraddress", e.target.value)
                }
              />
              {userNameTouched && formErrors.otheraddress && (
                <p className="msRedColor">{formErrors.otheraddress}</p>
              )}
            </>
          ) : (
            ""
          )}
          <br />
          <Grid container spacing={2}>
            <Grid className="ml-2">
              <MSButton
                variant="outlined"
                size="large"
                className="w-full rounded-full left-5"
                color="msSecondaryBgColor"
                text="Home"
                onClick={() => toggleOtherAddress(false)}
              />
            </Grid>
            <Grid className="ml-2">
              <MSButton
                variant="outlined"
                size="large"
                className="w-full rounded-full left-5"
                color="msSecondaryBgColor"
                text="Work"
                onClick={() => toggleOtherAddress(false)}
              />
            </Grid>
            <Grid className="ml-2">
              <MSButton
                variant="outlined"
                size="large"
                className="w-full rounded-full left-5"
                color="msSecondaryBgColor"
                text="Others"
                onClick={() => toggleOtherAddress(true)}
              />
            </Grid>
          </Grid>
        </FormControl>
        <MSButton
          className={`${styles.subButton} w-full mt-5 rounded-full`}
          text="Save"
          color="msSecondaryBgColor"
          disabled={
            Object.values(formData).some((value) => value.trim() === "") ||
            !!Object.values(formErrors).find((error) => error)
          }
          type="submit"
        />
      </form>
      <br />
      <br />
    </>
  );
}
