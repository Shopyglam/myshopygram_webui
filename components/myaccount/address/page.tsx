"use client"
import React, { useState } from "react";
import { FormControl, Grid } from "@mui/material";
import Inputs from "../../../components/input/page";
import { MSButton } from "../../../components/button/page";
import styles from "./style.module.css";
import { validateCharactersAllowed, validateCharactersLimit, validateNumberLimit, validateOnlyCharacters, validateOnlyNumbers, validateRequiredField } from "../../../helpers/formValidation";
import SubHeader from "../../../components/subheader/page";
import { accountAddress } from "../../../core/constant";
import Box from '@mui/material/Box';
import Textareas from "@/components/textarea/page";
import OrderDetailsCard from "@/components/order-details-card/page";
import { useMediaQuery } from '@mui/material';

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

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    console.log(formData)
  }

  const isMobile = useMediaQuery('(max-width:767px)');

  return (
    <>
      {isMobile ? (
        <div>
          <SubHeader title={accountAddress} />
          <div className={`p-4 ${styles.addressData}`}>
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
                  className={styles.field}
                  placeholder="Area"
                  label="Area*"
                  onChange={(e) => handleInputChange("Area", e.target.value)}
                />
                {userNameTouched && formErrors.Area && (
                  <p className="msRedColor">{formErrors.Area}</p>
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
                  className={styles.field}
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
                  className={styles.field}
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
                  className={styles.field}
                  placeholder="State"
                  label="State*"
                  onChange={(e) => handleInputChange("State", e.target.value)}
                  readonly={true}
                />
                {userNameTouched && formErrors.State && (
                  <p className="msRedColor">{formErrors.State}</p>
                )}
                <br />
                <Inputs
                  className={styles.field}
                  placeholder="City"
                  label="City*"
                  onChange={(e) => handleInputChange("City", e.target.value)}
                  readonly={true}
                />
                {userNameTouched && formErrors.City && (
                  <p className="msRedColor">{formErrors.City}</p>
                )}
                {myData ? (
                  <>
                    <Inputs
                      className='w-full m-auto mt-6'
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

                <p className="m-4 msGrayColor">
                  Save Address As
                </p>
                <div className="flex justify-around">
                  <MSButton
                    size="medium"
                    className={`h-9 rounded-full msBgLightGrayColor msBlackColor`}
                    text="Home"
                    onClick={() => toggleOtherAddress(false)}
                  />
                  <MSButton
                    size="large"
                    className={`h-9 rounded-full msBgLightGrayColor msBlackColor`}
                    text="Work"
                    onClick={() => toggleOtherAddress(false)}
                  />
                  <MSButton
                    size="large"
                    className={`h-9 rounded-full msBgLightGrayColor msBlackColor`}
                    text="Others"
                    onClick={() => toggleOtherAddress(true)}
                  />
                </div>
              </FormControl>
              <MSButton
                className={`mt-7 rounded-3xl mb-4 w-full`}
                text="Save"
                color="msSecondaryBgColor"
                type="submit"
              />
            </form>
          </div>
        </div>
      ) : (
        <div>
          <SubHeader title={accountAddress} />
          <Box sx={{ flexGrow: 1 }}>
            <Grid container spacing={3} className="mt-3">
              <Grid item xs={8}>
                <div className={`p-4 rounded-xl ${styles.addressData}`}>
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
                      {/* <Inputs
                      placeholder="Address"
                      label="Address*"
                      className={styles.field}
                      onChange={(e) => handleInputChange("Address", e.target.value)}
                      variant="outlined"
                    />
                    {userNameTouched && formErrors.Address && (
                      <p className="msRedColor">{formErrors.Address}</p>
                    )} */}

                      <Textareas
                        rows={2}
                        label="Address"
                        onChange={(e) => handleInputChange("Address", e.target.value)}
                        placeholder="Please type your address..."
                        className={styles.addressText}
                      />
                      {userNameTouched && formErrors.Address && (
                        <p className="msRedColor">{formErrors.Address}</p>
                      )}

                      <br />
                      <Box sx={{ flexGrow: 1 }}>
                        <Grid container spacing={4} className="pt-3">
                          <Grid item xs={6} className={styles.inputs}>
                            <Inputs
                              className={styles.field}
                              placeholder="Area"
                              label="Area*"
                              onChange={(e) => handleInputChange("Area", e.target.value)}
                            />
                            {userNameTouched && formErrors.Area && (
                              <p className="msRedColor">{formErrors.Area}</p>
                            )}
                          </Grid>
                          <Grid item xs={6} className={styles.inputs}>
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
                          </Grid>
                          <Grid item xs={6} className={styles.inputs}>
                            <Inputs
                              className={styles.field}
                              placeholder="Phone Number"
                              label="Phone Number*"
                              onChange={(e) => handleInputChange("number", e.target.value, 10)}
                              type="number"
                            />
                            {userNameTouched && formErrors.number && (
                              <p className="msRedColor">{formErrors.number}</p>
                            )}
                          </Grid>
                          <Grid item xs={6} className={styles.inputs}>
                            <Inputs
                              className={styles.field}
                              placeholder="Pincode"
                              label="Pincode*"
                              onChange={(e) => handleInputChange("Pincode", e.target.value, 10)}
                              type="number"
                            />
                            {userNameTouched && formErrors.Pincode && (
                              <p className="msRedColor">{formErrors.Pincode}</p>
                            )}
                          </Grid>
                          <Grid item xs={6} className={styles.inputs}>
                            <Inputs
                              className={styles.field}
                              placeholder="State"
                              label="State*"
                              onChange={(e) => handleInputChange("State", e.target.value)}
                              readonly={true}
                            />
                            {userNameTouched && formErrors.State && (
                              <p className="msRedColor">{formErrors.State}</p>
                            )}
                          </Grid>
                          <Grid item xs={6} className={styles.inputs}>
                            <Inputs
                              className={styles.field}
                              placeholder="City"
                              label="City*"
                              onChange={(e) => handleInputChange("City", e.target.value)}
                              readonly={true}
                            />
                            {userNameTouched && formErrors.City && (
                              <p className="msRedColor">{formErrors.City}</p>
                            )}
                          </Grid>
                        </Grid>
                      </Box>

                      {myData ? (
                        <>
                          <Inputs
                            className='w-full m-auto mt-6'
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

                      <p className="m-4 msGrayColor">
                        Save Address As
                      </p>
                      <div className="flex justify-between px-4">
                        <MSButton
                          size="large"
                          className={`${styles.homeButton} msBgLightGrayColor msBlackColor`}
                          text="Home"
                          onClick={() => toggleOtherAddress(false)}
                        />
                        <MSButton
                          size="large"
                          className={`${styles.workButton} msBgLightGrayColor msBlackColor`}
                          text="Work"
                          onClick={() => toggleOtherAddress(false)}
                        />
                        <MSButton
                          size="large"
                          className={`${styles.otherButton} msBgLightGrayColor msBlackColor`}
                          text="Others"
                          onClick={() => toggleOtherAddress(true)}
                        />
                      </div>
                    </FormControl>
                    <MSButton
                      className={`${styles.submitButton} mt-7 rounded-3xl mb-4`}
                      text="Save"
                      color="msSecondaryBgColor"
                      //   disabled={
                      //     Object.values(formData).some((value) => value.trim() === "") ||
                      //     !!Object.values(formErrors).find((error) => error)
                      //   }
                      type="submit"
                    />
                  </form>
                </div>
              </Grid>
              <Grid item xs={4}>
                <div>
                  <OrderDetailsCard />
                </div>
              </Grid>
            </Grid>
          </Box>
        </div>
      )}
    </>
  );
}
