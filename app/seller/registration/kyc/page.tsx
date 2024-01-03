import React, { ChangeEvent, useState, useRef } from "react";
import Inputs from "../../../../components/input/page";
import styles from "../../../seller/registration/style.module.css";
import SubHeader from "../../../../components/subheader/page";
import { MSButton } from "../../../../components/button/page";
import {
  validateGSTNumber,
  validateNumberLimit,
  validateStringNumber,
  validateRequiredField,
} from "../../../../helpers/formValidation";
import Textareas from "../../../../components/textarea/page";
import { useRouter } from "next/navigation";
import {BANKDETAIL} from '../../../../core/routes'
import { Kyc } from "../../../../core/constant";

export default function KYC() {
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
      errorMessage = validateRequiredField(value) || validateStringNumber(value);
    } else if (name === "gstNumber") {
      errorMessage = validateGSTNumber(value);
    }
    setFormErrors({ ...formErrors, [name]: errorMessage });
  };

  let router=useRouter();
  function submitForm(){
    router.push(BANKDETAIL)
  }
  return (
    <>
      <SubHeader title={Kyc} />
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

      {/* File Input 1 - Pan Card */}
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

      {/* File Input 2 - Pan Card */}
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

      {/* Aadhar Card Inputs */}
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

      {/* File Input 3 - Aadhar Card */}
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

      {/* File Input 4 - Aadhar Card */}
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
    </>
  );
}
