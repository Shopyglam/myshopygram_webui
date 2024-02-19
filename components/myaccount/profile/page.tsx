"use client";
import React, { ChangeEvent, useRef } from "react";
import Avatar from "@mui/material/Avatar";
import CameraAltIcon from "@mui/icons-material/CameraAlt";
import { useRouter } from "next/router";
// import styles from "../../../pages/seller/registration/style.module.css";
import styles from "../../../app/seller/registration/style.module.css";
import Header from "../../header/page";
import Inputs from "../../input/page";
import {
  validateBirthDate,
  validateCharactersAllowed,
  validateCharactersLimit,
  validateEmail,
  validateNumberLimit,
  validateOnlyNumbers,
  validateRequiredField,
} from "../../../helpers/formValidation";
import { useState } from "react";
import {
  FormControl,
  FormControlLabel,
  FormLabel,
  Radio,
  RadioGroup,
} from "@mui/material";
import { MSButton } from "../../button/page";
import { accountProfile } from "../../../core/constant";
import {
  File_Upload_MUTATION,
  Update_User_MUTATION,
} from "../../../services/api";
import { useMutation } from "@apollo/client";
import client from "../../../appolloClient";
import SubHeader from "@/components/subheader/page";

export default function UserProfile() {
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
  const fileInputRef1 = useRef<HTMLInputElement | null>(null);
  const [userImage, setUserImage] = useState<File | null>(null);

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
        validateCharactersLimit(value, limit || 10) ||
        validateRequiredField(value) ||
        validateOnlyNumbers(value);
    }
    if (key === "DateOfBirth") {
      errorMessage = validateRequiredField(value) || validateBirthDate(value);
    }
    setFormErrors({ ...formErrors, [key]: errorMessage });
  };
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData) {
    }
    console.warn("Data", formData);
  };
  const handleImageChange = (
    e: ChangeEvent<HTMLInputElement>,
    type: string
  ) => {
    const file = e.target.files && e.target.files[0];
    if (file) {
      setUserImage(file);
    }
  };
  const handleAttachButtonClick = (type: string) => {
    const fileInputRef = fileInputRef1;
    if (fileInputRef?.current) {
      fileInputRef.current.click();
    }
  };
  // call api
  const [registerUserMutation] = useMutation(File_Upload_MUTATION, {
    client,
  });
  const [userEditMutation] = useMutation(Update_User_MUTATION, {
    client,
  });

  const Submit = async () => {
    UserUpdate();
    console.log(fileInputRef1);

    try {
      console.log(userImage);
      const result = await registerUserMutation({
        variables: { file: userImage, purpose: 1 },
      });

      console.log("GraphQL Mutation Result:", result.data);
    } catch (error) {
      console.log(error);
    }
  };

  async function UserUpdate() {
    const token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzZWN1cml0eUlkIjoiNCIsIm5hbWUiOiIgIiwiaWQiOjQsInBob25lTm8iOiI3MDI4Njk1MDQ2IiwiaWF0IjoxNzA3Mzk0OTQxLCJleHAiOjE3MDc0ODEzNDF9.H6OKHIInNB5H_yQOUlg21M0UjojSf28wo6k5-6rKv7A";
    const result = await userEditMutation({
      variables: {
        updateUserInput: {
          userName: formData.username,
          email: formData.email,
          firstName: formData.firstname,
          lastName: formData.lastname,
          dateOfBirth: formData.DateOfBirth,
          userImage: "",
          gender: 2,
        },
      },
      context: {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    });

    // console.log("GraphQL Mutation Result:", result.data);
  }

  return (
    <>
      {/* <Header logo={""} headerData={[]} /> */}
      <SubHeader title={"My Profile"} />
      <div className="px-4 pb-4">
        <input
          type="file"
          accept="image/*"
          onChange={(e) => handleImageChange(e, "sellerImage")}
          ref={fileInputRef1}
          style={{ display: "none" }}
        />
        <Avatar
          className={`${styles.avatar}`}
          src={userImage ? URL.createObjectURL(userImage) : "/broken-image.jpg"}
          onClick={() => handleAttachButtonClick("userImage")}
        >
          <CameraAltIcon />
        </Avatar>
        <form onSubmit={handleSubmit} className="mt-4 w-full ">
          <FormControl className="w-full">
            <Inputs
              label="User Name*"
              placeholder="User Name"
              // ${styles.field}
              className={` w-full`}
              onChange={(e) => handleInputChange("username", e.target.value)}
              variant="outlined"
            />
            {userNameTouched && formErrors.username && (
              <p className="msRedColor">{formErrors.username}</p>
            )}
            <br />
            <div className="flex">
              <Inputs
                label="First Name*"
                placeholder="First Name"
                className="w-full mr-8"
                onChange={(e) => handleInputChange("firstname", e.target.value)}
                variant="outlined"
              />
              {userNameTouched && formErrors.firstname && (
                <p className="msRedColor">{formErrors.firstname}</p>
              )}
              <Inputs
                label="Last Name*"
                placeholder="Last Name"
                className="w-full"
                onChange={(e) => handleInputChange("lastname", e.target.value)}
                variant="outlined"
              />
              {userNameTouched && formErrors.lastname && (
                <p className="msRedColor">{formErrors.lastname}</p>
              )}
            </div><br />

            <Inputs
              label="Email*"
              placeholder="Email"
              onChange={(e) => handleInputChange("email", e.target.value)}
              type="email"
            />
            {userNameTouched && formErrors.email && (
              <p className="msRedColor">{formErrors.email}</p>
            )}
            <br />
            <Inputs
              label="Phone Number*"
              placeholder="Phone Number"
              onChange={(e) => handleInputChange("number", e.target.value, 10)}
              type="number"
            />
            {userNameTouched && formErrors.number && (
              <p className="msRedColor">{formErrors.number}</p>
            )}
            <br />
            <Inputs
              placeholder="Birth Date"
              label="Date Of Birth YYYY-MM-DD"
              onChange={(e) => handleInputChange("DateOfBirth", e.target.value)}
            />
            {userNameTouched && formErrors.DateOfBirth && (
              <p className="msRedColor">{formErrors.DateOfBirth}</p>
            )}
            <br />
            <div>
              <FormLabel
                id="demo-controlled-radio-buttons-group"
                className="m-2 "
              >
                Gender :
              </FormLabel> <br />
              <RadioGroup
                aria-labelledby="demo-controlled-radio-buttons-group"
                name="controlled-radio-buttons-group"
                className="contents"
                // value={value}
                onChange={(e) => handleInputChange("gender", e.target.value)}
              >
                <FormControlLabel
                  value="female"
                  control={<Radio />}
                  label="Female"
                />
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                <FormControlLabel value="male" control={<Radio />} label="Male" />
              </RadioGroup>
            </div>
          </FormControl>
          <MSButton
            // ${styles.subButton}
            className={` w-full mt-5 rounded-full`}
            text="Save"
            color="msSecondaryBgColor"
            // disabled={
            //   Object.values(formData).some((value) => value.trim() === "") ||
            //   !!Object.values(formErrors).find((error) => error)
            // }
            onClick={Submit}
            type="submit"
          />
        </form>
        <br />
        <br />
      </div>
    </>
  );
}
