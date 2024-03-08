"use client";
import React, { ChangeEvent, useRef } from "react";
import Avatar from "@mui/material/Avatar";
import CameraAltIcon from "@mui/icons-material/CameraAlt";
import styles from "./style.module.css";
import Header from "../../../Shared/subheader/page";
import Inputs from "../../../Shared/input/page";
import { KYC } from "../../../../core/routes";
import {
  validateCharactersAllowed,
  validateRequiredField,
} from "../../../../helpers/formValidation";
import { useState } from "react";
import { FormControl, Grid } from "@mui/material";
import { MSButton } from "../../../Shared/button/page";
import Textareas from "../../../Shared/textarea/page";
import { useRouter } from "next/navigation";
import { sellerRegister } from "../../../../core/constant";
import Steppers from "@/components/Shared/stepper/page";

export default function SellerRegistration() {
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
  const fileInputRef1 = useRef<HTMLInputElement | null>(null);
  const [sellerImage, setSellerImage] = useState<File | null>(null);
  const handleInputChange = (key: string, value: any) => {
    setUserNameTouched(true);
    setFormData((prevData) => ({ ...prevData, [key]: value }));
    let errorMessage = "";

    if (key === "username") {
      errorMessage =
        validateRequiredField(value) || validateCharactersAllowed(value);
    }
    if (key === "shopname") {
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
      errorMessage = validateRequiredField(value);
    }
    if (key === "state") {
      errorMessage = validateRequiredField(value);
    }
    if (key === "city") {
      errorMessage = validateRequiredField(value);
    }
    if (key === "message") {
      errorMessage = validateRequiredField(value);
    }
    setFormErrors({ ...formErrors, [key]: errorMessage });
  };
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData) {
    }
  };
  const handleImageChange = (
    e: ChangeEvent<HTMLInputElement>,
    type: string
  ) => {
    const file = e.target.files && e.target.files[0];
    if (file) {
      setSellerImage(file);
    }
  };
  const handleAttachButtonClick = (type: string) => {
    const fileInputRef = fileInputRef1;
    if (fileInputRef?.current) {
      fileInputRef.current.click();
    }
  };
  let router = useRouter();
  function submitForm() {
    router.push(KYC);
  }
  return (
    <>
      <Header title={sellerRegister} />
      <div className="flex h-screen mt-5">
        {/* <div className="w-1/3 bg-[#bd1e59]  text-white"> */}
        <img
          alt="Shopping illustration"
          className="w-1/3"
          // height="300"
          src="https://cdn.myshopyglam.com/asset/0_17095477278121_shopygram_image.webp"
          style={{
            // width:'100%',
            height: "100%",
            // aspectRatio: "400/300",
            // objectFit: "cover",
          }}
          // width="400"
        />
        <div>
          <div className="my-8">
            <Steppers />
          </div>
          <div
            className="px-2 ml-3"
            style={{ boxShadow: "0px 4px 15px 0px #00000040" }}
          >
            <input
              type="file"
              accept="image/*"
              onChange={(e) => handleImageChange(e, "sellerImage")}
              ref={fileInputRef1}
              style={{ display: "none" }}
            />

            <form onSubmit={handleSubmit} className="p-8 w-full ">
              <Grid container spacing={2}>
                <Grid item xs={6}>
                  <div className="flex items-center justify-between">
                    <Avatar
                      className={`${styles.avatar} mt-5`}
                      src={
                        sellerImage
                          ? URL.createObjectURL(sellerImage)
                          : "/broken-image.jpg"
                      }
                      onClick={() => handleAttachButtonClick("sellerImage")}
                    >
                      <CameraAltIcon />
                    </Avatar>
                    <div>
                      <MSButton
                        text="add picture"
                        className="mt-5 rounded-full bgSoftPeach textPurple"
                      />
                    </div>
                  </div>

                  <Textareas
                    rows={5}
                    label="shop description*"
                    className={`w-full rounded-full mt-5`}
                    onChange={(e: ChangeEvent<HTMLInputElement>) =>
                      handleInputChange("message", e.target.value)
                    }
                  />
                  {userNameTouched && formErrors.message && (
                    <p className="msRedColor">{formErrors.message}</p>
                  )}

                  <Inputs
                    label="Address*"
                    className={`w-full !mt-10`}
                    onChange={(e) =>
                      handleInputChange("Address", e.target.value)
                    }
                  />
                  {userNameTouched && formErrors.Address && (
                    <p className="msRedColor">{formErrors.Address}</p>
                  )}

                  <Inputs
                    label="User Name*"
                    className={`${styles.field} w-full !mt-10`}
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
                    label="Shop name*"
                    className={`${styles.field} !mt-10`}
                    onChange={(e) =>
                      handleInputChange("shopname", e.target.value)
                    }
                    variant="outlined"
                  />
                  {userNameTouched && formErrors.shopname && (
                    <p className="msRedColor">{formErrors.shopname}</p>
                  )}
                </Grid>

                <Grid item xs={6} className="w-full">
                  <Inputs
                    label="Road*"
                    onChange={(e) => handleInputChange("Road", e.target.value)}
                    className="w-full mt-9"
                  />
                  {userNameTouched && formErrors.Road && (
                    <p className="msRedColor">{formErrors.Road}</p>
                  )}
                  <br />
                  <Inputs
                    label="Area*"
                    className="w-full mt-10"
                    onChange={(e) => handleInputChange("Area", e.target.value)}
                  />
                  {userNameTouched && formErrors.Area && (
                    <p className="msRedColor">{formErrors.Area}</p>
                  )}
                  <Inputs
                    label="Pincode"
                    className="w-full mt-10"
                    onChange={(e) =>
                      handleInputChange("Pincode", e.target.value)
                    }
                  />
                  {userNameTouched && formErrors.Pincode && (
                    <p className="msRedColor">{formErrors.Pincode}</p>
                  )}
                  <Inputs
                    label="City*"
                    className="w-full mt-10"
                    onChange={(e) => handleInputChange("city", e.target.value)}
                    required
                  />
                  {userNameTouched && formErrors.city && (
                    <p className="msRedColor">{formErrors.city}</p>
                  )}
                  <Inputs
                    label="State*"
                    className="w-full mt-10"
                    onChange={(e) => handleInputChange("state", e.target.value)}
                  />
                  {userNameTouched && formErrors.state && (
                    <p className="msRedColor">{formErrors.state}</p>
                  )}
                  <MSButton
                    className={`${styles.subButton} w-full mt-12 rounded-full`}
                    text="Next"
                    color="msSecondaryBgColor"
                    disabled={
                      Object.values(formData).some(
                        (value) => value.trim() === ""
                      ) || !!Object.values(formErrors).find((error) => error)
                    }
                    onClick={submitForm}
                    type="submit"
                  />
                </Grid>
              </Grid>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}
