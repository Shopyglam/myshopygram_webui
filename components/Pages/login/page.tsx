// Import necessary libraries and components
"use client";
import { InputAdornment } from "@mui/material";
import styles from "../../../app/login/style.module.css";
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
import { useMutation, gql } from "@apollo/client";
import client from "../../../appolloClient";
// import {REGISTER_USER_MUTATION,SEND_OTP_MUTATION} from '../../../graphql/mutation';
import { checkPresentOrNot } from "../../../services/checkPresent";
import { sendOtp } from "../../../services/sendOtp";
import {
  REGISTER_USER_MUTATION,
  SEND_OTP_MUTATION,
} from "@/graphql/mutations/authUser";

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
    const sendOtps = sendOtp(phonenumber, sendOtpMutation);
    sendOtps.then((x) => {
      console.log(x);
    });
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
  };

  // prasent or not
  const [checkPresentOrNotMutation] = useMutation(REGISTER_USER_MUTATION, {
    client,
  });
  const submitNumber = async () => {
    const checkUser = checkPresentOrNot(phonenumber, checkPresentOrNotMutation);
    checkUser.then((x) => {
      localStorage.setItem(
        "presentOrNot",
        JSON.stringify(x.data.userexistOrNot)
      );
      setModalOpen(true);
      sendOtpsss();
    });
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
      {/* <div className={styles.loginContainer}>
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
      </div> */}
      <div className="flex h-screen w-full">
        <div className="flex flex-col justify-between bg-[#bd1e59] p-10 text-white w-1/2">
          <div>
            <h1 className="text-4xl font-bold">SHOPYGLAM</h1>
            <p className="mt-4 text-sm">
              Experience the joy of shopping with our app! Explore exclusive
              deals, easy navigation, and secure checkout for a delightful
              experience.
            </p>
          </div>
          <img
            alt="Shopping illustration"
            className="self-end"
            height="400"
            src="/placeholder.svg"
            style={{
              aspectRatio: "400/400",
              objectFit: "cover",
            }}
            width="400"
          />
        </div>
        <div className="flex flex-col items-center justify-center p-10 w-1/2">
          <div className="w-full max-w-md">
            <h2 className="text-3xl font-semibold mb-10">Log IN</h2>
            <div className="flex flex-col space-y-6">
              <div className="flex space-x-2">
                {/* <span className="bg-white px-4 py-3 rounded-l-md shadow-sm">
                  +91
                </span> */}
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
                  onChange={(e: ChangeEvent<HTMLInputElement>) =>
                    inputValue(e, 10)
                  }
                />
               
                {/* <p className={styles.textContain}>
          By entering your number you're agreeing to our <br />
          <a id={styles.link} href="/">
            &nbsp;Terms of Service&nbsp;
          </a>
          and
          <a id={styles.link} href="/">
            &nbsp;Privacy Policy&nbsp;
          </a>
        </p> */}
              </div>
              {phoneNumberTouched && errors.phonenumber && (
                  <p className="msRedColor mb-3">{errors.phonenumber}</p>
                )}
                <MSButton
                  size="large"
                  text="Next"
                  onClick={submitNumber}
                  className="w-full h-59 rounded-full mt-4 bgPurple"
                  disabled={
                    phonenumber === "" ||
                    !!Object.values(errors).find((error) => error)
                  }
                />
                {otpValue === true ? (
                  <Otps
                    open={otpValue}
                    onClose={closeModal}
                    phoneNumber={phonenumber}
                  />
                ) : (
                  ""
                )}
              {/* <button className="w-full bg-[#7d2043] text-white px-4 py-3 rounded-md shadow-sm hover:bg-[#6d1b3b]">
              Next
            </button> */}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
