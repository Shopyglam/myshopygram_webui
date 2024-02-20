'use client'
import React, { ChangeEvent } from "react";
// import styles from '../../../../../app/seller/registration/style.module.css';
import styles from '../style.module.css'
import { SHOPCREATED } from '../../../../../core/routes'
import { validateBankAccountNumber, validateIFSCCode, validateRequiredField, } from "../../../../../helpers/formValidation";
import { useState } from "react";
import { FormControl } from "@mui/material";
import { useRouter } from "next/navigation";
import { bankDetail } from "../../../../../core/constant";
import Inputs from "@/components/Shared/input/page";
import { MSButton } from "@/components/Shared/button/page";
import SubHeader from "@/components/Shared/subheader/page";

export default function BackDetails() {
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
      errorMessage = validateRequiredField(value) || validateBankAccountNumber(value);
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
  function submitForm() {
    router.push(SHOPCREATED)
  }
  return (
    <>
      <SubHeader title={bankDetail} />
      <form onSubmit={handleSubmit} className="mt-4 w-full px-2">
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
      </form>
    </>
  );
}
