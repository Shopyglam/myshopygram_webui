"use client";
import React, { useEffect, useState } from "react";
import { FormControl, Grid } from "@mui/material";
import Inputs from "../../../Shared/input/page";
import { MSButton } from "../../../Shared/button/page";
import styles from "./style.module.css";
import {
  validateCharactersAllowed,
  validateCharactersLimit,
  validateNumberLimit,
  validateOnlyCharacters,
  validateOnlyNumbers,
  validateRequiredField,
} from "../../../../helpers/formValidation";
import SubHeader from "../../../Shared/subheader/page";
import { accountAddress } from "../../../../core/constant";
import Box from "@mui/material/Box";
import Textareas from "@/components/Shared/textarea/page";
import OrderDetailsCard from "@/components/Shared/order-details-card/page";
import { useIsMobile } from "../../../../core/constant";
// import { User_Address_MUTATION } from "../../../../graphql/mutation";
import client from "../../../../appolloClient";
import { addAddress } from "../../../../services/address";
// import {
//   Get_Address_Pincode,
//   Get_Address_With_Id,
//   Get_All_State,
// } from "@/graphql/queries";
import { useMutation, useQuery } from "@apollo/client";
import { Get_Address_Pincode, Get_Address_With_Id, Get_All_State } from "@/graphql/queries/address";
import { User_Address_MUTATION } from "@/graphql/mutations/address";
// import { useRouter } from "next/navigation";
// import { useRouter } from "next/router";
let id: any;
export default function Address() {
  // useEffect(() => {
  //   const pathArray = window.location.pathname.split("/");
  //   const idString = pathArray[pathArray.length - 1];
  //   id = parseInt(idString, 10);
  // }, []);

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

  // call address post api
  const [UserAddressMutation] = useMutation(User_Address_MUTATION, {
    client,
  });
  ///get state id
  const matchedValues = allStatesData?.states?.filter(
    (item2: { name: any; State: any }) =>
      pincodeData?.findPostalPincode?.some(
        (item1: { State: any }) => item1.State === item2.name
      )
  );

  // function setAddressValue(dataWithId: any) {
  //   console.log(dataWithId);

  // }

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
      errorMessage =
        validateRequiredField(value) || validateCharactersAllowed(value);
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
    console.log(formData);
    const addAddresss = addAddress(formData, UserAddressMutation);
  }

  const isMobile = useIsMobile();

  /// Get_Address_With_Id
  useEffect(() => {
    const pathArray = window.location.pathname.split("/");
    const idString = pathArray[pathArray.length - 1];
    const id = parseInt(idString, 10); // Declare id using const

    // Fetch data based on ID
    if (id) {
      // Assuming you have an appropriate query for fetching data by ID
      client
        .query({
          query: Get_Address_With_Id,
          variables: { id },
        })
        .then((response) => {
          const dataWithId = response.data;
          console.log(dataWithId);
          if (dataWithId) {
            setFormData((prevData) => ({
              ...prevData,
              username: dataWithId?.address.fullName,
              Address: dataWithId?.address.address,
              Area: dataWithId?.address.area,
              City: dataWithId?.address.city,
              Pincode: dataWithId?.address.pincode,
              State: dataWithId?.address.State,
              number: dataWithId?.address.phoneNo,
              otheraddress: dataWithId?.address.otherAddressType,
              Road: dataWithId?.address.road,
            }));
          }
        })
        .catch((error) => {
          console.error("Error fetching data:", error);
        });
      console.log(formData);
    }
  }, [id]);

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
                  value={formData.username}
                  onChange={(e) =>
                    handleInputChange("username", e.target.value)
                  }
                  variant="outlined"
                />
                {userNameTouched && formErrors.username && (
                  <p className="msRedColor">{formErrors.username}</p>
                )}
                <br />
                <Inputs
                  placeholder="Address"
                  label="Address*"
                  value={formData.Address}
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
                  value={formData.Area}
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
                  value={formData.Road}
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
                  value={formData.number}
                  onChange={(e) =>
                    handleInputChange("number", e.target.value, 10)
                  }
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
                  value={formData.Pincode}
                  onChange={(e) =>
                    handleInputChange("Pincode", e.target.value, 10)
                  }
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
                  value={formData.State}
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
                  value={formData.City}
                  onChange={(e) => handleInputChange("City", e.target.value)}
                  readonly={true}
                />
                {userNameTouched && formErrors.City && (
                  <p className="msRedColor">{formErrors.City}</p>
                )}
                {myData ? (
                  <>
                    <Inputs
                      className="w-full m-auto mt-6"
                      placeholder="Other Address Type"
                      label="Other Address Type*"
                      value={formData.otheraddress}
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

                <p className="m-4 msGrayColor">Save Address As</p>
                <div className="flex justify-around">
                  <MSButton
                    size="medium"
                    className={`textPurple bgBlushPink h-8 shadow-none`}
                    text="Home"
                    onClick={() => toggleOtherAddress(false)}
                  />
                  <MSButton
                    size="large"
                    className={`textPurple bgBlushPink h-8 shadow-none`}
                    text="Work"
                    onClick={() => toggleOtherAddress(false)}
                  />
                  <MSButton
                    size="large"
                    className={`textPurple bgBlushPink h-8 shadow-none`}
                    text="Others"
                    onClick={() => toggleOtherAddress(true)}
                  />
                </div>
              </FormControl>
              <MSButton
                className={`mt-7 rounded-3xl mb-4 w-full`}
                text="Save"
                color="bgRedMaroon"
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
              <Grid item xs={12}>
                <div className={`p-4 rounded-xl ${styles.addressData}`}>
                  <form onSubmit={handleSubmit} className="mt-4 w-full ">
                    <FormControl className="w-full">
                      <Inputs
                        placeholder="Full Name"
                        label="Full Name*"
                        className={`${styles.field} w-full`}
                        onChange={(e) =>
                          handleInputChange("username", e.target.value)
                        }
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
                        onChange={(e) =>
                          handleInputChange("Address", e.target.value)
                        }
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
                              onChange={(e) =>
                                handleInputChange("Area", e.target.value)
                              }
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
                              onChange={(e) =>
                                handleInputChange("Road", e.target.value)
                              }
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
                              onChange={(e) =>
                                handleInputChange("number", e.target.value, 10)
                              }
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
                              onChange={(e) =>
                                handleInputChange("Pincode", e.target.value, 10)
                              }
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
                              onChange={(e) =>
                                handleInputChange("State", e.target.value)
                              }
                              // readonly={true}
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
                              onChange={(e) =>
                                handleInputChange("City", e.target.value)
                              }
                              // readonly={true}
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
                            className="w-full m-auto mt-6"
                            placeholder="Other Address Type"
                            label="Other Address Type*"
                            onChange={(e) =>
                              handleInputChange("otheraddress", e.target.value)
                            }
                          />
                          {userNameTouched && formErrors.otheraddress && (
                            <p className="msRedColor">
                              {formErrors.otheraddress}
                            </p>
                          )}
                        </>
                      ) : (
                        ""
                      )}
                      <div className="mt-4">
                        <p className="m-4  msGrayColor mediumGray">
                          Save Address As
                        </p>
                        <div className="flex justify-between px-4">
                          <MSButton
                            size="large"
                            className={`${styles.homeButton} textPurple bgBlushPink h-8 shadow-none`}
                            text="Home"
                            onClick={() => toggleOtherAddress(false)}
                          />
                          <MSButton
                            size="large"
                            className={`${styles.workButton} textPurple bgBlushPink h-8 shadow-none`}
                            text="Work"
                            onClick={() => toggleOtherAddress(false)}
                          />
                          <MSButton
                            size="large"
                            className={`${styles.otherButton} textPurple bgBlushPink h-8 shadow-none`}
                            text="Others"
                            onClick={() => toggleOtherAddress(true)}
                          />
                        </div>
                      </div>
                    </FormControl>
                    <MSButton
                      className={`${styles.submitButton} mt-7 rounded-3xl mb-4 h-8`}
                      text="Save"
                      color="bgRedMaroon"
                      // disabled={
                      //   Object.values(formData).some(
                      //     (value) => value.trim() === ""
                      //   ) || !!Object.values(formErrors).find((error) => error)
                      // }
                      type="submit"
                    />
                  </form>
                </div>
              </Grid>
              {/* <Grid item xs={4}>
                <div>
                  <OrderDetailsCard />
                </div>
              </Grid> */}
            </Grid>
          </Box>
        </div>
      )}
    </>
  );
}
