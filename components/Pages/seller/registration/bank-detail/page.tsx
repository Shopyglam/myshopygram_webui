"use client"
import React, { ChangeEvent, useEffect, useState } from "react";
import styles from "../style.module.css";
import { SHOPCREATED } from "../../../../../core/routes";
import {
  validateBankAccountNumber,
  validateIFSCCode,
  validateRequiredField,
} from "../../../../../helpers/formValidation";
import { FormControl, Grid } from "@mui/material";
import { useRouter } from "next/navigation";
import { bankDetail, useIsMobile } from "../../../../../core/constant";
import Inputs from "@/components/Shared/input/page";
import { MSButton } from "@/components/Shared/button/page";
import SubHeader from "@/components/Shared/subheader/page";
// import Steppers from "@/components/Shared/stepper/page";
import { Seller_Bank_Detail_MUTATION } from "@/graphql/mutations/sellerInfo";
import { useMutation } from "@apollo/client";
import client from "@/appolloClient";
import { bank_detail } from "@/services/bankDeatil";

export default function BackDetails() {
  const isMobile=useIsMobile();
  useEffect(() => {
    const sellerInfo = localStorage.getItem("sellerInfo");
    if (sellerInfo) {
      const parsedSellerInfo = JSON.parse(sellerInfo);
      console.log(parsedSellerInfo.bankDetails);
      
      setFormData({
        ...formData,
        BankAccountNo: parsedSellerInfo.bankDetails.bankAccountNo,
        AccountHolderName:parsedSellerInfo.bankDetails.bankAccountHolderName,
        BranchName:parsedSellerInfo.bankDetails.bankBranchName,
        IFSCCode : parsedSellerInfo.bankDetails.bankIFSC,
        BankName: parsedSellerInfo.bankDetails.bankName
        // ...parsedSellerInfo
      });
    }
  }, []);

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
      submitForm();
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
      <div className="flex h-screen mt-5">
        {isMobile ? '' :
           <img
           alt="Shopping illustration"
           className="w-1/3"
           src="https://cdn.myshopyglam.com/asset/0_17096436456126_shopygram_image.webp"
           style={{
             height: "100%",
           }}
         />}
     
        <div>
          {/* <div className="my-8">
            <Steppers />
          </div> */}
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
                    value={formData.BankAccountNo}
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
                    value={formData.BankName}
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
                    value={formData.IFSCCode}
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
                    value={formData.AccountHolderName}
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
                    value={formData.BranchName}
                  />
                  {userNameTouched && formErrors.BranchName && (
                    <p className="msRedColor">{formErrors.BranchName}</p>
                  )}
                </Grid>
              </Grid>
            </form>
            <Grid container spacing={2} className="py-12 justify-end">
              <Grid item xs={isMobile ? 12:4}>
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
                    Object.values(formData).some((value:any) => value.trim() === "") ||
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
