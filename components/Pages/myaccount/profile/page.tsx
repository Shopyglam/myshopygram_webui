"use client";
import React, { ChangeEvent, useEffect, useRef } from "react";
import Avatar from "@mui/material/Avatar";
import CameraAltIcon from "@mui/icons-material/CameraAlt";
import { useRouter } from "next/router";
import styles from "../../seller/registration/style.module.css";
import Header from "../../../Shared/header/page";
import Inputs from "../../../Shared/input/page";
import {
  validateBirthDate,
  validateCharactersAllowed,
  validateCharactersLimit,
  validateEmail,
  validateNumberLimit,
  validateOnlyNumbers,
  validateRequiredField,
} from "../../../../helpers/formValidation";
import { useState } from "react";
import {
  FormControl,
  FormControlLabel,
  FormLabel,
  Radio,
  RadioGroup,
} from "@mui/material";
import { MSButton } from "../../../Shared/button/page";
import { accountProfile, useIsMobile } from "../../../../core/constant";
// import {
//   File_Upload_MUTATION,
//   Update_User_MUTATION,
// } from "../../../../graphql/mutation";
import { useMutation, useQuery } from "@apollo/client";
import client from "@/appolloClient";
import SubHeader from "@/components/Shared/subheader/page";
import { userUpdates } from "../../../../services/userUpdate";
// import { User_Me_Query } from "../../../../graphql/queries";
import { fileUpload } from "../../../../services/fileUpload";
import { Update_User_MUTATION } from "@/graphql/mutations/users";
import { User_Me_Query } from "@/graphql/queries/users";
import { File_Upload_MUTATION } from "@/graphql/mutations/fileUpload";

export default function UserProfile() {
  const isMobile = useIsMobile();
  // call api

  const [userEditMutation] = useMutation(Update_User_MUTATION, {
    client,
  });
  // const token = localStorage.getItem("Token");
  const { loading, error, data } = useQuery(User_Me_Query);
  console.log(data);

  const [fileUploadMutation] = useMutation(File_Upload_MUTATION, {
    client,
  });
  //
  const [userNameTouched, setUserNameTouched] = useState(false);
  const [formData, setFormData] = useState({
    username: "",
    firstname: "",
    lastname: "",
    email: "",
    number: "",
    DateOfBirth: "",
    gender: 0,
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

  const handleInputChange = (key: string, value: any, limit?: number) => {
    setUserNameTouched(true);
    setFormData((prevData) => ({ ...prevData, [key]: value }));
    console.log(formData);
  if(key ==='gender'){
    let parsedValue = parseInt(value, 10); 
    setFormData({
      ...formData,
      [key]: parsedValue,
    });
  }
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
    // console.warn("Data", formData);
  };
  const handleImageChange = (
    e: ChangeEvent<HTMLInputElement>,
    type: string
  ) => {
    const file = e.target.files && e.target.files[0];
    console.log(file);
    const userImages = fileUpload(file, 1, fileUploadMutation);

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

  const Submit = async () => {
    const updateUser = userUpdates(formData, userEditMutation);
    updateUser.then((x) => {});
  };

  useEffect(() => {
    if (data?.GetCurrentUser) {
      const {
        userName,
        firstName,
        lastName,
        email,
        phoneNo,
        dateOfBirth,
        gender,
      } = data?.GetCurrentUser;
      setFormData({
        username: userName,
        firstname: firstName,
        lastname: lastName,
        email: email,
        number: phoneNo,
        DateOfBirth: dateOfBirth,
        gender: gender,
      });
    }
  }, [data]);
  return (
    <div>
      {isMobile ? (
        <>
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
              src={
                userImage ? URL.createObjectURL(userImage) : "/broken-image.jpg"
              }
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
                  value={formData.username}
                  className={` w-full`}
                  onChange={(e) =>
                    handleInputChange("username", e.target.value)
                  }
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
                    value={formData.firstname}
                    className="w-full mr-8"
                    onChange={(e) =>
                      handleInputChange("firstname", e.target.value)
                    }
                    variant="outlined"
                  />
                  {userNameTouched && formErrors.firstname && (
                    <p className="msRedColor">{formErrors.firstname}</p>
                  )}
                  <Inputs
                    label="Last Name*"
                    placeholder="Last Name"
                    className="w-full"
                    value={formData.lastname}
                    onChange={(e) =>
                      handleInputChange("lastname", e.target.value)
                    }
                    variant="outlined"
                  />
                  {userNameTouched && formErrors.lastname && (
                    <p className="msRedColor">{formErrors.lastname}</p>
                  )}
                </div>
                <br />

                <Inputs
                  label="Email*"
                  placeholder="Email"
                  value={formData.email}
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
                  placeholder="Birth Date"
                  label="Date Of Birth YYYY-MM-DD"
                  value={formData.DateOfBirth}
                  onChange={(e) =>
                    handleInputChange("DateOfBirth", e.target.value)
                  }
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
                  </FormLabel>{" "}
                  <br />
                  <RadioGroup
                    aria-labelledby="demo-controlled-radio-buttons-group"
                    name="controlled-radio-buttons-group"
                    className="contents"
                    value={formData.gender}
                    onChange={(e) =>
                      handleInputChange("gender", e.target.value)
                    }
                  >
                    <FormControlLabel
                      value={2}
                      control={<Radio />}
                      label="Female"
                    />
                    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                    <FormControlLabel
                      value={1}
                      control={<Radio />}
                      label="Male"
                    />
                  </RadioGroup>
                </div>
              </FormControl>
              <MSButton
                // ${styles.subButton}
                className={` w-full mt-5 rounded-full bgPirple`}
                text="Save"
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
      ) : (
        <>
          <SubHeader title={"My Profile"} />
          <div
            className="px-4 pb-4"
            style={{ boxShadow: "0px 4px 15px 0px #00000040" }}
          >
            <input
              type="file"
              accept="image/*"
              onChange={(e) => handleImageChange(e, "sellerImage")}
              ref={fileInputRef1}
              style={{ display: "none" }}
            />

            <form onSubmit={handleSubmit} className="mt-4 w-full ">
              <FormControl className="w-full">
                <div className="flex mt-4">
                  <div className="w-full !mr-8 flex  items-center justify-between">
                    <Avatar
                      className={`${styles.avatar}`}
                      src={
                        userImage
                          ? URL.createObjectURL(userImage)
                          : "/broken-image.jpg"
                      }
                      onClick={() => handleAttachButtonClick("userImage")}
                    >
                      <CameraAltIcon />
                    </Avatar>
                    <div>
                      <MSButton
                        text="Edit Profile"
                        className="rounded-full bgLightPink w-full textPurple"
                      />
                    </div>
                  </div>
                  <div className="w-full text-center flex items-center">
                    <Inputs
                      label="User Name*"
                      placeholder="User Name"
                      // ${styles.field}
                      value={formData.username}
                      className={` w-full`}
                      onChange={(e) =>
                        handleInputChange("username", e.target.value)
                      }
                      variant="outlined"
                    />
                    {userNameTouched && formErrors.username && (
                      <p className="msRedColor">{formErrors.username}</p>
                    )}
                  </div>
                </div>
                <br />
                <div className="flex mt-4">
                  <div className="w-full !mr-8">
                    <Inputs
                      label="First Name*"
                      placeholder="First Name"
                      className="w-full"
                      value={formData.firstname}
                      onChange={(e) =>
                        handleInputChange("firstname", e.target.value)
                      }
                      variant="outlined"
                    />
                    {userNameTouched && formErrors.firstname && (
                      <p className="msRedColor">{formErrors.firstname}</p>
                    )}
                  </div>
                  <div className="w-full">
                    <Inputs
                      label="Last Name*"
                      placeholder="Last Name"
                      className="w-full"
                      value={formData.lastname}
                      onChange={(e) =>
                        handleInputChange("lastname", e.target.value)
                      }
                      variant="outlined"
                    />
                    {userNameTouched && formErrors.lastname && (
                      <p className="msRedColor">{formErrors.lastname}</p>
                    )}
                  </div>
                </div>
                <br />
                <div className="flex mt-4">
                  <div className="w-full !mr-8">
                    <Inputs
                      label="Email*"
                      placeholder="Email"
                      className="w-full"
                      value={formData.email}
                      onChange={(e) =>
                        handleInputChange("email", e.target.value)
                      }
                      type="email"
                    />
                    {userNameTouched && formErrors.email && (
                      <p className="msRedColor">{formErrors.email}</p>
                    )}
                    {/* <br /> */}
                  </div>
                  <div className="w-full">
                    <Inputs
                      label="Phone Number*"
                      placeholder="Phone Number"
                      className="w-full"
                      value={formData.number}
                      onChange={(e) =>
                        handleInputChange("number", e.target.value, 10)
                      }
                      type="number"
                    />
                    {userNameTouched && formErrors.number && (
                      <p className="msRedColor">{formErrors.number}</p>
                    )}
                  </div>
                </div>
                <br />
                <div className="flex mt-4">
                  <div className="w-full !mr-8">
                    <Inputs
                      placeholder="Birth Date"
                      label="Date Of Birth YYYY-MM-DD"
                      className="w-full"
                      value={formData.DateOfBirth}
                      onChange={(e) =>
                        handleInputChange("DateOfBirth", e.target.value)
                      }
                    />
                    {userNameTouched && formErrors.DateOfBirth && (
                      <p className="msRedColor">{formErrors.DateOfBirth}</p>
                    )}
                  </div>

                  {/* <br /> */}
                  <div className="mb-4 w-full">
                    <FormControl>
                      <FormLabel id="demo-controlled-radio-buttons-group">
                        Gender
                      </FormLabel>
                      <RadioGroup
                        aria-labelledby="demo-controlled-radio-buttons-group"
                        name="controlled-radio-buttons-group"
                        value={formData.gender}
                        onChange={(e) =>
                          handleInputChange("gender", e.target.value)
                        }
                      >
                        <div className="inline-block justify-between">
                        <FormControlLabel
                          value={2}
                          control={<Radio />}
                          label="Female"
                          // className="mx-2"
                        />
                        <FormControlLabel
                          value={1}
                          control={<Radio />}
                          label="Male"
                          className="mx-4"
                        />
                        </div>
                      </RadioGroup>
                    </FormControl>
                  </div>
                </div>
              </FormControl>
              <MSButton
                // ${styles.subButton}
                className={` w-1/4 mt-5 rounded-full bgPurple`}
                text="Save"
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
      )}
    </div>
  );
}
