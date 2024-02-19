// Import necessary libraries and components
'use client'
import { InputAdornment } from "@mui/material";
import styles from '../../../app/login/style.module.css';
import Otps from "@/app/login/otp";
import React, { ChangeEvent, useState } from "react";
import { MSButton } from "@/components/Shared/button/page";
import Inputs from "@/components/Shared/input/page";
import indiaFlag from "../../../public/icons/indiaFlag.png";
import ShopygramIcon from "../../../public/icons/shopygram 1.png";
import {
  validateCharactersLimit,
  validateRequiredField,
  validateOnlyNumbers,
} from "../../../helpers/formValidation";
import { useMutation, gql } from '@apollo/client';
import client from '../../../appolloClient';
import {REGISTER_USER_MUTATION,SEND_OTP_MUTATION} from '../../../services/api';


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
    const phoneError =
      validateCharactersLimit(inputValue, limit) ||
      validateRequiredField(inputValue) ||
      validateOnlyNumbers(inputValue);
    setErrors((prevErrors) => ({
      ...prevErrors,
      phonenumber: phoneError,
    }));
  };

  /// send otp

  const [sendOtpMutation] = useMutation(SEND_OTP_MUTATION);
  const sendOtpsss = async () => {
    try {
      const result = await sendOtpMutation({
        variables: {
          sendOtp: {
            phoneNo: phonenumber,
          },
        },
      });
    }
    catch(error){
      console.log(error);
    }
    }

 // prasent or not
  const [registerUserMutation] = useMutation(REGISTER_USER_MUTATION, {
    client,
  });
  const sendOtp = async () => {
    console.log("Sending OTP for phone number:", phonenumber);
    setModalOpen(true);
    try {
      const result = await registerUserMutation({
        variables: { 
            phoneNo: phonenumber
         },
      });
      if (result.data) sendOtpsss();
      localStorage.setItem('presentOrNot', JSON.stringify(result.data.userexistOrNot));
      console.log("GraphQL Mutation Result:", result.data);
      setModalOpen(true);
    } catch (error) {
      console.log(error);
    }
  };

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
        {otpValue === true ? <Otps open={otpValue} onClose={closeModal}  phoneNumber={phonenumber}/> : ""}
        <p className={styles.textContain}>
          By entering your number you're agreeing to our <br />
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
