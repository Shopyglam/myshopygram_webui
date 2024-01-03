import { InputAdornment } from "@mui/material";
import styles from "../login/style.module.css";
import Otps from "./otp";
import React, { ChangeEvent, useState } from "react";
import { MSButton } from "../../components/button/page";
import Inputs from "../../components/input/page";
import indiaFlag from "../../public/icons/indiaFlag.png";
import ShopygramIcon from "../../public/icons/shopygram 1.png";
import {
  validateCharactersLimit,
  validateNumberLimit,
  validateOnlyNumbers,
  validateRequiredField,
} from "../../helpers/formValidation";

let phoneError: string;
export default function Logins() {
  const [otpValue, setModalOpen] = useState(false);
  const [phonenumber, setPhoneNumber] = useState("");
  const [phoneNumberTouched, setPhoneNumberTouched] = useState(false);
  const [errors, setErrors] = useState({
    phonenumber: "",
  });
  const closeModal = () => {
    setModalOpen(false);
  };
  const inputValue = (e: ChangeEvent<HTMLInputElement>, limit: number) => {
    setPhoneNumber(e.target.value);
    setPhoneNumberTouched(true);
    const inputValue = e.target.value;
    phoneError =
      validateCharactersLimit(inputValue, limit) ||
      validateRequiredField(inputValue) ||
      validateOnlyNumbers(inputValue);
    setErrors((prevErrors) => ({
      ...prevErrors,
      phonenumber: phoneError,
    }));
  };
  function sendOtp() {
    if (!phoneError && phonenumber) {
      setModalOpen(true);
    }
  }
  return (
    <>
      <div className={styles.loginContainer}>
        <div className={styles.logoWrapper}>
          <img src={ShopygramIcon.src} className={styles.logoImag} />
        </div>
        <Inputs
          className={`${styles.inputNumber} w-full rounded-full`}
          text="Number"
          label=""
          placeholder="Please Enter Your Mobile number"
          type="number"
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <img
                  src={indiaFlag.src}
                  alt="indiaFlag"
                  height="30px"
                  width="30px"
                  className="m-0 p-0"
                />{" "}
                &nbsp; +91 &nbsp;{" "}
              </InputAdornment>
            ),
          }}
          onChange={(e: ChangeEvent<HTMLInputElement>) => inputValue(e, 10)}
        />
        {phoneNumberTouched && errors.phonenumber && (
          <p className="msRedColor mb-3">{errors.phonenumber}</p>
        )}
        <MSButton
          size="large"
          color="msSecondaryBgColor"
          text="Next"
          onClick={sendOtp}
          className="w-full h-59 rounded-full mt-4"
          disabled={
            phonenumber === "" || !!Object.values(errors).find((error) => error)
          }
        />
        {otpValue === true ? <Otps open={otpValue} onClose={closeModal} /> : ""}
        <p className={styles.textContain}>
          By entering your number your're agreeing to our <br />
          <a id={styles.link} href="/">
            &nbsp;Terms of Service&nbsp;
          </a>
          and
          <a id={styles.link} href="/">
            &nbsp;Privacy Policy&nbsp;
          </a>
        </p>
      </div>
    </>
  );
}
