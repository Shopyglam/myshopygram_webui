"use client";
import React, { ChangeEvent, useState, useRef } from "react";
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
import { Kyc } from "../../../../../core/constant";
import { Grid } from "@mui/material";
import Steppers from "@/components/Shared/stepper/page";
import client from "@/appolloClient";
import { Seller_Kyc_MUTATION } from "@/graphql/mutations/sellerInfo";
import { useMutation } from "@apollo/client";
import { addKyc } from "@/services/kyc";

export default function KYC() {
  const [sellerKycMutation] = useMutation(Seller_Kyc_MUTATION, {
    client,
  });
  const [panCardImage1, setPanCardImage1] = useState<File | null>(null);
  const [panCardImage2, setPanCardImage2] = useState<File | null>(null);
  const [aadharCard1, setAadharCard1] = useState<File | null>(null);
  const [aadharCard2, setAadharCard2] = useState<File | null>(null);
  const fileInputRef1 = useRef<HTMLInputElement | null>(null);
  const fileInputRef2 = useRef<HTMLInputElement | null>(null);
  const fileInputRef3 = useRef<HTMLInputElement | null>(null);
  const fileInputRef4 = useRef<HTMLInputElement | null>(null);

  const [kycForm, setKycForm] = useState({
    aadhar: "",
    pan: "",
    gstNumber: "",
    gstAddress: "",
    aadharFront: "",
    aadharBack: "",
    panFront: "",
    panBack: "",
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
        case "panCard1":
          setPanCardImage1(file);
          break;
        case "panCard2":
          setPanCardImage2(file);
          break;
        case "aadharCard1":
          setAadharCard1(file);
          break;
        case "aadharCard2":
          setAadharCard2(file);
          break;
        default:
          break;
      }
    }
  };

  const handleAttachButtonClick = (type: string) => {
    const fileInputRef =
      type === "panCard1"
        ? fileInputRef1
        : type === "panCard2"
        ? fileInputRef2
        : type === "aadharCard1"
        ? fileInputRef3
        : type === "aadharCard2"
        ? fileInputRef4
        : null;

    if (fileInputRef?.current) {
      fileInputRef.current.click();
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
    console.log(kycForm);

    const kycResponsive = await addKyc(kycForm, sellerKycMutation);
    if (kycResponsive.data.saveKYC) {
      router.push(BANKDETAIL);
    }
  }
  return (
    <>
      <SubHeader title={Kyc} />
      {/* <div className="px-2">
      <Inputs
        label="Pan Card Number*"
        placeholder="Pan Card Number*"
        className={`${styles.field} w-full`}
        variant="outlined"
        onChange={(e) => handleInputChange("pan", e.target.value)}
      />
      {userNameTouched && formErrors.pan && (
        <p className="msRedColor">{formErrors.pan}</p>
      )}

      <input
        type="file"
        accept="image/*"
        onChange={(e) => handleImageChange(e, "panCard1")}
        ref={fileInputRef1}
        style={{ display: "none" }}
      />
      <p className="text-center">{panCardImage1?.name}</p>
      <MSButton
        className={`${styles.subButton} w-full mt-2 rounded-full m-0`}
        text="Attach front PAN card 1"
        color="msSecondaryBgColor"
        onClick={() => handleAttachButtonClick("panCard1")}
        type="button"
      />

      <input
        type="file"
        accept="image/*"
        onChange={(e) => handleImageChange(e, "panCard2")}
        ref={fileInputRef2}
        style={{ display: "none" }}
      />
      <p>{panCardImage2?.name}</p>
      <MSButton
        className={`${styles.subButton} w-full mt-2 rounded-full`}
        text="Attach front PAN card 2"
        color="msSecondaryBgColor"
        onClick={() => handleAttachButtonClick("panCard2")}
        type="button"
      />

      <Inputs
        label="Aadhar Card*"
        placeholder="Aadhar Card*"
        className={`${styles.field} w-full mt-5`}
        variant="outlined"
        onChange={(e) => handleInputChange("aadhar", e.target.value, 12)}
      />
      {userNameTouched && formErrors.aadhar && (
        <p className="msRedColor">{formErrors.aadhar}</p>
      )}

      <input
        type="file"
        accept="image/*"
        onChange={(e) => handleImageChange(e, "aadharCard1")}
        ref={fileInputRef3}
        style={{ display: "none" }}
      />
      <p className="text-center">{aadharCard1?.name}</p>
      <MSButton
        className={`${styles.subButton} w-full mt-2 rounded-full m-0`}
        text="Aadhar Card 1"
        color="msSecondaryBgColor"
        onClick={() => handleAttachButtonClick("aadharCard1")}
        type="button"
      />

      <input
        type="file"
        accept="image/*"
        onChange={(e) => handleImageChange(e, "aadharCard2")}
        ref={fileInputRef4}
        style={{ display: "none" }}
      />
      <p>{aadharCard2?.name}</p>
      <MSButton
        className={`${styles.subButton} w-full mt-2 rounded-full`}
        text="Aadhar Card 2"
        color="msSecondaryBgColor"
        onClick={() => handleAttachButtonClick("aadharCard2")}
        type="button"
      />

      <Inputs
        label="GST Number (If Available)*"
        placeholder="GST Number (If Available)"
        className={`${styles.field} w-full mt-5`}
        variant="outlined"
        onChange={(e) => handleInputChange("gstNumber", e.target.value)}
      />
      {userNameTouched && formErrors.gstNumber && (
        <p className="msRedColor">{formErrors.gstNumber}</p>
      )}

      <Textareas
        label="GST Address (If Available)*"
        placeholder="GST Address (If Available)"
        rows={3}
        className="w-full mt-4"
        onChange={(e) => handleInputChange("gstAddress", e.target.value)}
      />
      {userNameTouched && formErrors.gstAddress && (
        <p className="msRedColor">{formErrors.gstAddress}</p>
      )}

      <MSButton
        className={`${styles.subButton} w-full mt-5 rounded-full`}
        text="Next"
        color="msSecondaryBgColor"
        disabled={
          Object.values(kycForm).some((value) => value.trim() === "") ||
          !!Object.values(formErrors).find((error) => error)
        }
        onClick={submitForm}
        type="button"
      />
      <MSButton
        className={`${styles.subButton} w-full mt-2 rounded-full bg-black`}
        text="Skip Now"
        color="msSecondaryBgColor"
        type="button"
        onClick={submitForm}
      />
      </div> */}
      <div className="flex mt-5">
        <img
          alt="Shopping illustration"
          className="w-1/3"
          src="https://cdn.myshopyglam.com/asset/0_17096192115426_shopygram_image.webp"
          style={{
            height: "100%",
          }}
        />

        <div>
          <div className="my-8">
            <Steppers />
          </div>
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
                  onChange={(e) => handleInputChange("pan", e.target.value)}
                />
                {userNameTouched && formErrors.pan && (
                  <p className="msRedColor">{formErrors.pan}</p>
                )}
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleImageChange(e, "panCard1")}
                  ref={fileInputRef1}
                  style={{ display: "none" }}
                />
                <p className="text-center">{panCardImage1?.name}</p>

                <MSButton
                  className={`${styles.subButton} w-full mt-12 m-0 h-40 bgSoftPeach textPurple`}
                  text="Attach front PAN card 1"
                  // color="bgSoftPeach"
                  onClick={() => handleAttachButtonClick("panCard1")}
                  type="button"
                />

                <Textareas
                  label="GST Address (If Available)*"
                  placeholder="GST Address (If Available)"
                  rows={4}
                  className="w-full mt-12"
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
                  onChange={(e) => handleImageChange(e, "aadharCard1")}
                  ref={fileInputRef3}
                  style={{ display: "none" }}
                />
                <p className="text-center">{aadharCard1?.name}</p>
                <MSButton
                  className={`${styles.subButton} w-full mt-12 m-0 h-40 bgSoftPeach textPurple`}
                  text="Aadhar Card 1"
                  // color="msSecondaryBgColor"
                  onClick={() => handleAttachButtonClick("aadharCard1")}
                  type="button"
                />
                <Inputs
                  label="GST Number (If Available)*"
                  placeholder="GST Number (If Available)"
                  className={`${styles.field} w-full !mt-12`}
                  variant="outlined"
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
              <Grid item xs={4}>
                <MSButton
                  text="Skip"
                  className="bgSoftPeach textPurple rounded-full w-full"
                />
              </Grid>
              <Grid item xs={4}>
                <MSButton
                  text="Next"
                  className="bgPurple rounded-full w-full"
                  onClick={submitForm}
                />
              </Grid>
            </Grid>
          </div>
        </div>
      </div>
    </>
  );
}
