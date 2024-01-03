import React, { ChangeEvent, useRef } from "react";
import Avatar from "@mui/material/Avatar";
import CameraAltIcon from "@mui/icons-material/CameraAlt";
import styles from "../../../pages/seller/registration/style.module.css";
import Header from "../../../components/subheader/page";
import Inputs from "../../../components/input/page";
import {KYC} from '../../../core/routes'
import { validateCharactersAllowed, validateRequiredField } from "../../../helpers/formValidation";
import { useState } from "react";
import { FormControl } from "@mui/material";
import { MSButton } from "../../../components/button/page";
import Textareas from "../../../components/textarea/page";
import { useRouter } from "next/navigation";
import { sellerRegister } from "../../../core/constant";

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
  let router=useRouter();
  function submitForm(){
    router.push(KYC)
  }
  return (
    <>
      <Header title={sellerRegister}/>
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
          sellerImage ? URL.createObjectURL(sellerImage) : "/broken-image.jpg"
        }
        onClick={() => handleAttachButtonClick("sellerImage")}
      >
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
            label="Shop name*"
            className={styles.field}
            onChange={(e) => handleInputChange("shopname", e.target.value)}
            variant="outlined"
          />
          {userNameTouched && formErrors.shopname && (
            <p className="msRedColor">{formErrors.shopname}</p>
          )}
          <br />
          <Textareas
            rows={3}
            label="shop description*"
            className={`w-full rounded-full`}
            onChange={(e: ChangeEvent<HTMLInputElement>) =>
              handleInputChange("message", e.target.value)
            }
          />
          {userNameTouched && formErrors.message && (
            <p className="msRedColor">{formErrors.message}</p>
          )}
          <br />
          <Inputs
            label="Address*"
            onChange={(e) => handleInputChange("Address", e.target.value)}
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
            label="City*"
            onChange={(e) => handleInputChange("city", e.target.value)}
            required
          />
          {userNameTouched && formErrors.city && (
            <p className="msRedColor">{formErrors.city}</p>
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
        
        </FormControl>
        <MSButton
          className={`${styles.subButton} w-full mt-5 rounded-full`}
          text="Next"
          color="msSecondaryBgColor"
          disabled={
            Object.values(formData).some((value) => value.trim() === "") ||
            !!Object.values(formErrors).find((error) => error)
          }
          onClick={submitForm}
          type="submit"
        />
      </form>
      <br />
      <br />
    </>
  );
}
