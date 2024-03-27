"use client";
import React, { ChangeEvent } from "react";
// import styles from '../../../../../app/seller/registration/style.module.css';
import styles from "../style.module.css";
import { SHOPCREATED } from "../../../../../core/routes";
import {
  validateBankAccountNumber,
  validateIFSCCode,
  validateRequiredField,
} from "../../../../../helpers/formValidation";
import { useState } from "react";
import { FormControl, Grid } from "@mui/material";
import { useRouter } from "next/navigation";
import { bankDetail } from "../../../../../core/constant";
import Inputs from "@/components/Shared/input/page";
import { MSButton } from "@/components/Shared/button/page";
import SubHeader from "@/components/Shared/subheader/page";
import Steppers from "@/components/Shared/stepper/page";
import { Seller_Bank_Detail_MUTATION } from "@/graphql/mutations/sellerInfo";
import { useMutation } from "@apollo/client";
import client from "@/appolloClient";
import { bank_detail } from "@/services/bankDeatil";

export default function BackDetails() {
  const [sellerBankDetilMutation] = useMutation(Seller_Bank_Detail_MUTATION, {
    client,
  });

  const [userNameTouched, setUserNameTouched] = useState(false);
  const [formData, setFormData] = useState({
    BankAccountNo: "",
    AccountHolderName: "",
    BranchName: "",
    IFSCCode: "",
    BankName: "",
  });

  const [formErrors, setFormErrors] = useState({
    AccountHolderName: "",
    BankAccountNo: "",
    BranchName: "",
    BankName: "",
    IFSCCode: "",
  });
  const handleInputChange = (key: string, value: any) => {
    setUserNameTouched(true);
    setFormData((prevData) => ({ ...prevData, [key]: value }));
    let errorMessage = "";

    if (key === "BankAccountNo") {
      errorMessage =
        validateRequiredField(value) || validateBankAccountNumber(value);
    }
    if (key === "AccountHolderName") {
      errorMessage = validateRequiredField(value);
    }
    if (key === "BankName") {
      errorMessage = validateRequiredField(value);
    }
    if (key === "IFSCCode") {
      errorMessage = validateRequiredField(value) || validateIFSCCode(value);
    }
    if (key === "BranchName") {
      errorMessage = validateRequiredField(value);
    }

    setFormErrors({ ...formErrors, [key]: errorMessage });
  };
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData) {
    }
  };
  let router = useRouter();
  async function submitForm() {
    const kycResponsive = await bank_detail(formData, sellerBankDetilMutation);
    console.log(kycResponsive);
    if (kycResponsive.data.saveBank) {
      router.push(SHOPCREATED);
    }
  }
  return (
    <>
      <SubHeader title={bankDetail} />
      {/* <form onSubmit={handleSubmit} className="mt-4 w-full px-2">
        <FormControl className="w-full">
          <Inputs
            label="Bank Account No.*"
            placeholder="Bank Account No"
            className={`${styles.field} w-full`}
            onChange={(e) => handleInputChange("BankAccountNo", e.target.value)}
            variant="outlined"
          />

          {userNameTouched && formErrors.BankAccountNo && (
            <p className="msRedColor">{formErrors.BankAccountNo}</p>
          )}
          <br />
          <Inputs
            label="Account Holder Name*"
            placeholder="Account Holder Name"
            className={styles.field}
            onChange={(e) =>
              handleInputChange("AccountHolderName", e.target.value)
            }
            variant="outlined"
          />
          {userNameTouched && formErrors.AccountHolderName && (
            <p className="msRedColor">{formErrors.AccountHolderName}</p>
          )}
          <br />

          <Inputs
            label="Bank Name*"
            placeholder="Bank Name"
            onChange={(e) => handleInputChange("BankName", e.target.value)}
          />
          {userNameTouched && formErrors.BankName && (
            <p className="msRedColor">{formErrors.BankName}</p>
          )}
          <br />

          <Inputs
            label="IFSC Code*"
            placeholder="IFSC Code"
            onChange={(e) => handleInputChange("IFSCCode", e.target.value)}
          />
          {userNameTouched && formErrors.IFSCCode && (
            <p className="msRedColor">{formErrors.IFSCCode}</p>
          )}
          <br />
          <Inputs
            label="Branch Name*"
            placeholder="Branch Name"
            onChange={(e) => handleInputChange("BranchName", e.target.value)}
          />
          {userNameTouched && formErrors.BranchName && (
            <p className="msRedColor">{formErrors.BranchName}</p>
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
          type="submit"
          onClick={submitForm}
        />
        <MSButton
          className={`${styles.subButton} w-full mt-2 rounded-full bg-black`}
          text="Skip Now"
          color="msSecondaryBgColor"
          type="button"
          onClick={submitForm}
        />
      </form> */}
      <div className="flex h-screen mt-5">
        <img
          alt="Shopping illustration"
          className="w-1/3"
          src="https://cdn.myshopyglam.com/asset/0_17096436456126_shopygram_image.webp"
          style={{
            height: "100%",
          }}
        />
        <div>
          <div className="my-8">
            <Steppers />
          </div>
          <div
            className="px-2 ml-3 w-full"
            style={{ boxShadow: "0px 4px 15px 0px #00000040" }}
          >
            <form onSubmit={handleSubmit} className="mt-4 w-full px-2">
              <Grid container spacing={2}>
                <Grid item xs={6}>
                  <Inputs
                    label="Bank Account No.*"
                    placeholder="Bank Account No"
                    className={`${styles.field} w-full mt-12`}
                    onChange={(e) =>
                      handleInputChange("BankAccountNo", e.target.value)
                    }
                    variant="outlined"
                  />
                  {userNameTouched && formErrors.BankAccountNo && (
                    <p className="msRedColor">{formErrors.BankAccountNo}</p>
                  )}

                  <Inputs
                    label="Bank Name*"
                    placeholder="Bank Name"
                    className="w-full mt-12"
                    onChange={(e) =>
                      handleInputChange("BankName", e.target.value)
                    }
                  />
                  {userNameTouched && formErrors.BankName && (
                    <p className="msRedColor">{formErrors.BankName}</p>
                  )}

                  <Inputs
                    label="IFSC Code*"
                    placeholder="IFSC Code"
                    className="w-full mt-12"
                    onChange={(e) =>
                      handleInputChange("IFSCCode", e.target.value)
                    }
                  />
                  {userNameTouched && formErrors.IFSCCode && (
                    <p className="msRedColor">{formErrors.IFSCCode}</p>
                  )}
                </Grid>
                <Grid item xs={6}>
                  <Inputs
                    label="Account Holder Name*"
                    placeholder="Account Holder Name"
                    className={`${styles.field} w-full mt-12`}
                    onChange={(e) =>
                      handleInputChange("AccountHolderName", e.target.value)
                    }
                    variant="outlined"
                  />
                  {userNameTouched && formErrors.AccountHolderName && (
                    <p className="msRedColor">{formErrors.AccountHolderName}</p>
                  )}
                  <Inputs
                    label="Branch Name*"
                    placeholder="Branch Name"
                    className="w-full mt-12"
                    onChange={(e) =>
                      handleInputChange("BranchName", e.target.value)
                    }
                  />
                  {userNameTouched && formErrors.BranchName && (
                    <p className="msRedColor">{formErrors.BranchName}</p>
                  )}
                </Grid>
              </Grid>
            </form>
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
