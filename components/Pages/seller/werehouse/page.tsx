"use client";
import router from "next/router";
import React, { useState } from "react";
import { FormControl, Grid } from "@mui/material";
import Inputs from "../../../Shared/input/page";
import { MSButton } from "../../../Shared/button/page";
import styles from "../registration/style.module.css";
import {
  validateCharactersAllowed,
  validateCharactersLimit,
  validateNumberLimit,
  validateOnlyCharacters,
  validateOnlyNumbers,
  validateRequiredField,
} from "../../../../helpers/formValidation";
import { pickupAddress } from "../../../../core/constant";
import SubHeader from "../../../Shared/subheader/page";
import { Get_Address_Pincode, Get_All_State } from "@/graphql/queries/address";
import { useQuery } from "@apollo/client";

export default function PickAddress() {
  const [myData, setMyData] = useState(false);
  const [userNameTouched, setUserNameTouched] = useState(false);
  const [formData, setFormData] = useState({
    companyname: "",
    Address: "",
    Road: "",
    Pincode: "",
    State: "",
    City: "",
    number: "",
  });

  const [formErrors, setFormErrors] = useState({
    Address: "",
    companyname: "",
    Road: "",
    Pincode: "",
    State: "",
    City: "",
    number: "",
  });

  const handleBackClick = () => {
    router.back();
  };
  const handleInputChange = (key: string, value: string, limit?: number) => {
    setUserNameTouched(true);
    setFormData((prevData) => ({ ...prevData, [key]: value }));
    let errorMessage = "";

    if (key === "companyname") {
      errorMessage = validateRequiredField(value);
    }
    if (key === "Address") {
      errorMessage = validateRequiredField(value);
    }
    if (key === "Road") {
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
    setFormErrors({ ...formErrors, [key]: errorMessage });
  };

  //get all states
  const pincode = 400068;
  const {
    loading: allStatesLoading,
    error: allStatesError,
    data: allStatesData,
  } = useQuery(Get_All_State);

  //get data base on pincode
  const {
    loading: pincodeLoading,
    error: pincodeError,
    data: pincodeData,
  } = useQuery(Get_Address_Pincode, {
    variables: { pincode },
  });
  ///get state id
  const matchedValues = allStatesData?.states?.filter(
    (item2: { name: any; State: any }) =>
      pincodeData?.findPostalPincode?.some(
        (item1: { State: any }) => item1.State === item2.name
      )
  );
  console.log(matchedValues);
  
  function handleSubmit() {}
  return (
    <>
      <SubHeader title={pickupAddress} />
      <form onSubmit={handleSubmit} className="mt-4 w-full ">
        <FormControl className="w-full">
          <Inputs
            label="Company Name*"
            className={`${styles.field} w-full`}
            onChange={(e) => handleInputChange("companyname", e.target.value)}
            variant="outlined"
          />
          {userNameTouched && formErrors.companyname && (
            <p className="msRedColor">{formErrors.companyname}</p>
          )}
          <br />
          <Inputs
            label="Block No./Building*"
            className={styles.field}
            onChange={(e) => handleInputChange("Address", e.target.value)}
            variant="outlined"
          />
          {userNameTouched && formErrors.Address && (
            <p className="msRedColor">{formErrors.Address}</p>
          )}
          <br />
          <Inputs
            label="Road / Area*"
            className={styles.field}
            onChange={(e) => handleInputChange("Road", e.target.value)}
            variant="outlined"
          />
          {userNameTouched && formErrors.Road && (
            <p className="msRedColor">{formErrors.Road}</p>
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
            label="Pincode*"
            onChange={(e) => handleInputChange("Pincode", e.target.value, 10)}
            type="number"
          />
          {userNameTouched && formErrors.Pincode && (
            <p className="msRedColor">{formErrors.Pincode}</p>
          )}
          <br />
          <Inputs
            label="City*"
            onChange={(e) => handleInputChange("City", e.target.value)}
            readonly={true}
          />
          {userNameTouched && formErrors.City && (
            <p className="msRedColor">{formErrors.City}</p>
          )}
          <br />
          <Inputs
            label="State*"
            onChange={(e) => handleInputChange("State", e.target.value)}
            readonly={true}
          />
          {userNameTouched && formErrors.State && (
            <p className="msRedColor">{formErrors.State}</p>
          )}
          <br />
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
