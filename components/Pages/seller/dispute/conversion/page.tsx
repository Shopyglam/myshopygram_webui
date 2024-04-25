'use client'
import React, { useState } from "react";
import { DialogBox } from "../../../../Shared/dialog/page";
import Inputs from "../../../../Shared/input/page";
import SubHeader from "../../../../Shared/subheader/page";
import { validateOnlyNumbers, validateRequiredField } from "../../../../../helpers/formValidation";
import { Avatar, Button, Card, CardContent, Input, InputAdornment } from "@mui/material";
import { MSButton } from "@/components/Shared/button/page";
import UploadIcon from '@mui/icons-material/Upload';
import style from './style.module.css'

const ConversionPage = () => {
  const orderId = "9999-111111-9999";
  const [reasonTouched, setReasonTouched] = useState(false);
  const [formData, setFormData] = useState({ 
    reason: "",
    reasons: "",
    amount: "" 
  });
  const [formErrors, setFormErrors] = useState({ 
    reason: "",
    reasons: "",
    amount: ""
  });
  const handleInputChange = (key: string, value: any) => {
    setReasonTouched(true);
    setFormData((prevData) => ({ ...prevData, [key]: value }));
    let errorMessage = "";

    if (key === "reason") {
      errorMessage = validateRequiredField(value);
    }
    if (key === "reasons") {
      errorMessage = validateRequiredField(value);
    }
    if (key === "amount") {
      errorMessage = validateRequiredField(value) || validateOnlyNumbers(value);
    }
    setFormErrors((prevErrors) => ({ ...prevErrors, [key]: errorMessage }));
  };
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.reason && !formErrors.reason) {
      console.log(formData);
    }
  };
  return (
    <div>
      <div className="flex justify-between">
        <div className="w-full"> <SubHeader title={orderId} /></div>
        <div className="w-1/6 flex justify-end items-center">
          <DialogBox
            buttonLabel="Close Dispute"
            buttonStyle="rounded-3xl"
            dialogTitle="Close Dispute"
            cancelButtonLabel="Cancel"
            contentData={
              <div className="p-5">
                <Inputs
                  className="w-full"
                  label="Reason *"
                  placeholder="Reason type here..."
                  required
                  variant="outlined"
                  onChange={(e) => handleInputChange("reason", e.target.value)}
                  value={formData.reason}
                />
                {reasonTouched && formErrors.reason && (
                  <p className="msRedColor">{formErrors.reason}</p>
                )}
              </div>
            }
            agreeButtonLabel="Save"
            handleSave={handleSubmit}
            disableAgreeButton={Object.values(formData).some((value) =>
              value.trim() === "") || !!Object.values(formErrors).find((error) => error)}
          />
        </div>
      </div>
      <div key="1" className="flex h-screen bg-white dark:bg-zinc-800">
        <div className="flex flex-col w-full">
          <header className="border-b dark:border-zinc-700 p-4">
            <h2 className="text-xl font-bold flex items-center gap-2">
              <Avatar alt="Remy Sharp" src="https://prod-shopy-assets.s3.ap-south-1.amazonaws.com/products/5_17017147099500_shopygram_image.webp" />
              <div>
                Damini Creator
                <span className="text-xs text-green-600 block">Online</span>
              </div>
            </h2>
          </header>
          <main className="flex-1 overflow-auto p-4">
            <div className="space-y-4">
              <div className="flex items-end gap-2">
                <div className="rounded-lg bg-zinc-200 dark:bg-zinc-700 p-2">
                  <p className="text-sm">Hello, how are you?</p>
                </div>
              </div>
              <div className="flex items-end gap-2 justify-end">
                <div className="rounded-lg bg-blue-500 text-white p-2">
                  <p className="text-sm">I'm fine, thanks for asking!</p>
                </div>
              </div>
              <div className="flex items-end gap-2">
                <div className="rounded-lg bg-zinc-200 dark:bg-zinc-700 p-2">
                  <p className="text-sm">Welcome...</p>
                </div>
              </div>
            </div>
          </main>
          <footer>
            <div className="flex items-center gap-2">
              <UploadIcon />
              <div  className="w-3/4">
                <Inputs
                  label="Reason *"
                  placeholder="Enter reason..."
                  className="flex"
                  required
                  onChange={(e) => handleInputChange("reasons", e.target.value)}
                  value={formData.reasons}
                />
                {reasonTouched && formErrors.reasons && (
                  <p className="msRedColor">{formErrors.reasons}</p>
                )}
              </div>
              <div className="w-1/4">
                <Inputs
                  label="Amount *"
                  placeholder="Enter amount..."
                  className="flex"
                  required
                  onChange={(e) => handleInputChange("amount", e.target.value)}
                  value={formData.amount}
                />
                {reasonTouched && formErrors.amount && (
                  <p className="msRedColor">{formErrors.amount}</p>
                )}
              </div>
              <div className="flex">
              <MSButton text="Send" color="bgRedMaroon" />
              </div>
            </div>
          </footer>
        </div>
      </div>
    </div>
  );
};

export default ConversionPage;
