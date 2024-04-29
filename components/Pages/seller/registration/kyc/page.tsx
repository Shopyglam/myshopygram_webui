"use client";
import React, { ChangeEvent, useState, useRef, useEffect } from "react";
import Inputs from "../../../../Shared/input/page"; 
import styles from "../style.module.css";
import SubHeader from "../../../../Shared/subheader/page";
import { MSButton } from "../../../../Shared/button/page"; 
import {
  validateGSTNumber,
  validateNumberLimit,
  validateStringNumber,
  validateRequiredField,
} from "../../../../../helpers/formValidation";
import Textareas from "../../../../Shared/textarea/page";
import { useRouter } from "next/navigation";
import { BANKDETAIL } from "../../../../../core/routes";
import { Kyc, useIsMobile } from "../../../../../core/constant";
import { Grid } from "@mui/material";
// import Steppers from "@/components/Shared/stepper/page";
import client from "@/appolloClient";
import { Seller_Kyc_MUTATION } from "@/graphql/mutations/sellerInfo";
import { useMutation } from "@apollo/client";
import { addKyc } from "@/services/kyc";

export default function KYC() {
  const isMobile=useIsMobile();
  let aadharCardFrontLink: any = "";
  let aadharCardBackLink: any = "";
  let panCardFrontLink: any = "";
  let panCardBackLink: any = "";
  useEffect(() => {
    const sellerInfo = localStorage.getItem("sellerInfo");
    if (sellerInfo) {
      const parsedSellerInfo = JSON.parse(sellerInfo);
      console.log(parsedSellerInfo.kycDetails);
      setKycForm({
        ...kycForm,
        aadhar: parsedSellerInfo.kycDetails.aadharCardNo || "",
        pan: parsedSellerInfo.kycDetails.panCardNo || "",
        gstNumber: parsedSellerInfo.kycDetails.gstNo || "",
        gstAddress: parsedSellerInfo.kycDetails.gstAddress || "",
        // Assuming you have URLs for the attached images in your kycDetails
        // If not, you need to adjust this part accordingly
        aadharFront: parsedSellerInfo.kycDetails.aadharCardFront || "",
        aadharBack: parsedSellerInfo.kycDetails.aadharCardBack || "",
        panFront: parsedSellerInfo.kycDetails.panCardFront || "",
        panBack: parsedSellerInfo.kycDetails.panCardBack || "",
      });
      
      aadharCardFrontLink = parsedSellerInfo.kycDetails.aadharCardFront;
      aadharCardBackLink = parsedSellerInfo.kycDetails.aadharCardBack;
      panCardFrontLink = parsedSellerInfo.kycDetails.panCardFront;
      panCardBackLink = parsedSellerInfo.kycDetails.panCardBack;

      // console.log(aadharCardFrontLink,aadharCardBackLink,panCardFrontLink);
      
    }
  }, []);

  const [sellerKycMutation] = useMutation(Seller_Kyc_MUTATION, {
    client,
  });
 
  const [panCardImage, setPanCardImage] = useState<File | null>(null);
  const [aadharCardImage, setAadharCardImage] = useState<File | null>(null);
 
  const panCardInputRef = useRef<HTMLInputElement | null>(null);
  const aadharCardInputRef = useRef<HTMLInputElement | null>(null);
 
  const [kycForm, setKycForm] = useState({
    aadhar: "",
    pan: "",
    gstNumber: "",
    gstAddress: "",
    aadharFront:"",
    aadharBack:"",
    panFront:"",
    panBack:"",

  });
  const [formErrors, setFormErrors] = useState({
    aadhar: "",
    pan: "",
    gstNumber: "",
    gstAddress: "",
  });
  const [userNameTouched, setUserNameTouched] = useState(false);
 
  const handleImageChange = (
    e: ChangeEvent<HTMLInputElement>,
    type: string
  ) => {
    const file = e.target.files && e.target.files[0];

    if (file) {
      switch (type) {
        case "panCard":
          setPanCardImage(file);
          break;
        case "aadharCard":
          setAadharCardImage(file);
          break;
        default:
          break;
      }
    }
  };
 
  const handleAttachButtonClick = (type: string) => {
    if (type === "panCard" && panCardInputRef.current) {
      panCardInputRef.current.click();
    } else if (type === "aadharCard" && aadharCardInputRef.current) {
      aadharCardInputRef.current.click();
    }
  };
 
  const handleInputChange = (name: string, value: string, limit?: any) => {
    setUserNameTouched(true);
    setKycForm((prevData) => ({ ...prevData, [name]: value }));
    let errorMessage = "";

    if (name === "aadhar") {
      errorMessage =
        validateRequiredField(value) || validateNumberLimit(value, limit);
    } else if (name === "pan") {
      errorMessage =
        validateRequiredField(value) || validateStringNumber(value);
    } else if (name === "gstNumber") {
      errorMessage = validateGSTNumber(value);
    }
    setFormErrors({ ...formErrors, [name]: errorMessage });
  };

  let router = useRouter();

async function submitForm() {
  console.log("KYC Form Data:", kycForm);

  const kycResponsive = await addKyc(kycForm, sellerKycMutation);
  if (kycResponsive.data.saveKYC) {
    router.push(BANKDETAIL);
  }
}

 

  return (
    <>
      <SubHeader title={Kyc} />
      <div className="flex mt-5">
      {isMobile ? '' :   
      <img
          alt="Shopping illustration"
          className="w-1/3"
          src="https://cdn.myshopyglam.com/asset/0_17096192115426_shopygram_image.webp"
          style={{
            height: "100%",
          }}
        />}
      

        <div>
          {/* <div className="my-8"> 
            <Steppers />
          </div> */}
          <div
            className="px-2 ml-3"
            style={{ boxShadow: "0px 4px 15px 0px #00000040" }}
          > 
            <Grid container spacing={2} className="mt-4">
              <Grid item xs={6}> 
                <Inputs
                  label="Pan Card Number*"
                  placeholder="Pan Card Number*"
                  className={`${styles.field} w-full mt-2`}
                  variant="outlined"
                  value={kycForm.pan}
                  onChange={(e) => handleInputChange("pan", e.target.value)}
                /> 
                {userNameTouched && formErrors.pan && (
                  <p className="msRedColor">{formErrors.pan}</p>
                )} 
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleImageChange(e, "panCard")}
                  ref={panCardInputRef}
                  style={{ display: "none" }}
                /> 
                {panCardImage ? (
                  <img
                    src={URL.createObjectURL(panCardImage)}
                    alt="Pan Card"
                    className="mt-2"
                    style={{ maxWidth: "100%", width: "450px", maxHeight: "500px", height: "auto" }}
                  />
                ) : (
                  <MSButton
                    className={`${styles.subButton} w-full mt-12 m-0 h-40 bgSoftPeach textPurple`}
                    text="Attach front PAN card"
                    onClick={() => handleAttachButtonClick("panCard")}
                    type="button"
                  />
                )} 
                <Textareas
                  label="GST Address (If Available)*"
                  placeholder="GST Address (If Available)"
                  rows={4}
                  className="w-full mt-12"
                  value={kycForm.gstAddress}
                  onChange={(e) =>
                    handleInputChange("gstAddress", e.target.value)
                  }
                /> 
                {userNameTouched && formErrors.gstAddress && (
                  <p className="msRedColor">{formErrors.gstAddress}</p>
                )}
              </Grid>
              <Grid item xs={6}> 
                <Inputs
                  label="Aadhar Card*"
                  placeholder="Aadhar Card*"
                  className={`${styles.field} w-full mt-5`}
                  variant="outlined"
                  value={kycForm.aadhar}
                  onChange={(e) =>
                    handleInputChange("aadhar", e.target.value, 12)
                  }
                /> 
                {userNameTouched && formErrors.aadhar && (
                  <p className="msRedColor">{formErrors.aadhar}</p>
                )} 
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleImageChange(e, "aadharCard")}
                  ref={aadharCardInputRef}
                  style={{ display: "none" }}
                /> 
                {aadharCardImage ? (
                  <img
                    src={URL.createObjectURL(aadharCardImage)}
                    alt="Aadhar Card"
                    className="mt-2"
                    style={{ maxWidth: "100%", width: "450px", maxHeight: "500px", height: "auto" }}
                  />
                ) : (
                  <MSButton
                    className={`${styles.subButton} w-full mt-12 m-0 h-40 bgSoftPeach textPurple`}
                    text="Attach Aadhar Card"
                    onClick={() => handleAttachButtonClick("aadharCard")}
                    type="button"
                  />
                )} 
                <Inputs
                  label="GST Number (If Available)*"
                  placeholder="GST Number (If Available)"
                  className={`${styles.field} w-full !mt-12`}
                  variant="outlined"
                  value={kycForm.gstNumber}
                  onChange={(e) =>
                    handleInputChange("gstNumber", e.target.value)
                  }
                /> 
                {userNameTouched && formErrors.gstNumber && (
                  <p className="msRedColor">{formErrors.gstNumber}</p>
                )}
              </Grid>
            </Grid> 
            <Grid container spacing={2} className="py-12 justify-end">
              <Grid item  xs={isMobile ? 12:4}>
                <MSButton
                  text="Skip"
                  className="bgSoftPeach textPurple rounded-full w-full"
                />
              </Grid>
              <Grid item xs={isMobile ? 12:4}>
                <MSButton
                  text="Next"
                  className="bgPurple rounded-full w-full"
                  onClick={submitForm}
                  disabled={
                    Object.values(kycForm).some((value:any) => value.trim() === "") ||
                    !!Object.values(formErrors).find((error) => error)
                  }
                />
              </Grid>
            </Grid>
          </div>
        </div>
      </div>
    </>
  );
}
