// Import necessary libraries and components
'use client'
import { InputAdornment } from "@mui/material";
import styles from '../../../app/login/style.module.css';
import Otps from "@/app/login/otp";
import React, { ChangeEvent, useState } from "react";
import { MSButton } from "@/components/Shared/button/page";
import Inputs from "@/components/Shared/input/page";
import indiaFlag from "../../../public/icons/indiaFlag.png";
import ShopygramIcon from "../../../public/icons/shopyglamLogo.svg";
import {
  validateCharactersLimit,
  validateRequiredField,
  validateOnlyNumbers,
} from "../../../helpers/formValidation";
import { useMutation, gql } from '@apollo/client';
import client from '../../../appolloClient';
// import {REGISTER_USER_MUTATION,SEND_OTP_MUTATION} from '../../../graphql/mutation';
import { checkPresentOrNot } from "../../../services/checkPresent";
import { sendOtp } from "../../../services/sendOtp";
import { REGISTER_USER_MUTATION, SEND_OTP_MUTATION } from "@/graphql/mutations/authUser";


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

  /// send otp api

  const [sendOtpMutation] = useMutation(SEND_OTP_MUTATION);
  const sendOtpsss = async () => {
    const sendOtps = sendOtp(phonenumber,sendOtpMutation);
    sendOtps.then((x)=>{
      console.log(x);
      
    })
    // try {
    //   const result = await sendOtpMutation({
    //     variables: {
    //       sendOtpInput: {
    //         phoneNo: phonenumber, // Make sure 'phonenumber' is defined and holds the user's phone number
    //       },
    //     },
    //   });
    //   // Assuming you want to do something with the result, like displaying a message
    //   console.log(result.data.sendOtps.message);
    // } catch (error) {
    //   console.error(error);
    // }
  }
  

 // prasent or not
  const [checkPresentOrNotMutation] = useMutation(REGISTER_USER_MUTATION, {
    client,
  });
  const submitNumber = async () => {
    const checkUser=checkPresentOrNot(phonenumber,checkPresentOrNotMutation)
    checkUser.then((x)=>{
      localStorage.setItem('presentOrNot', JSON.stringify(x.data.userexistOrNot));
      setModalOpen(true);
      sendOtpsss();
    })
    // console.log("Sending OTP for phone number:", phonenumber);
    // setModalOpen(true);
    // try {
    //   const result = await registerUserMutation({
    //     variables: { 
    //         phoneNo: phonenumber
    //      },
    //   });
    //   if (result.data) sendOtpsss();
    //   localStorage.setItem('presentOrNot', JSON.stringify(result.data.userexistOrNot));
    //   console.log("GraphQL Mutation Result:", result.data);
    //   setModalOpen(true);
    // } catch (error) {
    //   console.log(error);
    // }
  };

  return (
    <>
      <div className={styles.loginContainer}>
        <div className={styles.logoWrapper}>
          <img src="https://cdn.myshopyglam.com/asset/0_17090140242018_shopygram_image.webp" className={styles.logoImag} />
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
          text="Next"
          onClick={submitNumber}
          className="w-full h-59 rounded-full mt-4 bgPurple"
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
