// Import necessary libraries and components
"use client";
import { InputAdornment } from "@mui/material";
import styles from "../../../app/login/style.module.css";
import Otps from "@/app/login/otp";
import React, { ChangeEvent, useState } from "react";
import { MSButton } from "@/components/Shared/button/page";
import Inputs from "@/components/Shared/input/page";
import indiaFlag from "../../../public/icons/indiaFlag.png";
import {
  validateCharactersLimit,
  validateRequiredField,
  validateOnlyNumbers,
} from "../../../helpers/formValidation";
import { useMutation, gql } from "@apollo/client";
import {client0} from "../../../appolloClient";
// import {REGISTER_USER_MUTATION,SEND_OTP_MUTATION} from '../../../graphql/mutation';
import { checkPresentOrNot } from "../../../services/checkPresent";
import { sendOtp } from "../../../services/sendOtp";
import {
  REGISTER_USER_MUTATION,
  SEND_OTP_MUTATION,
} from "@/graphql/mutations/authUser";
import { useIsMobile } from "@/core/constant";

export default function Logins() {
  const isMobile = useIsMobile();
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

  const [sendOtpMutation] = useMutation(SEND_OTP_MUTATION, { client: client0 })
  const sendOtpsss = async () => {
    const sendOtps = sendOtp(phonenumber, sendOtpMutation);
    sendOtps.then((x) => {
      console.log(x);
    });
  };

  // prasent or not
  const [checkPresentOrNotMutation] = useMutation(REGISTER_USER_MUTATION, { client: client0 })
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
  };

  return (
    <>
      {isMobile ? (
        <div className={styles.loginContainer}>
          <div className={styles.logoWrapper}>
            <img
              src="https://cdn.myshopyglam.com/asset/0_17090140242018_shopygram_image.webp"
              className={styles.logoImag}
            />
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
      ) : (
        <div className="shadow flex my-10" style={{height:'70%',alignItems:'center'}}>
            <img
              alt="Shopping illustration"
              className="self-end sm:w-1/2 md:w-1/3 lg:w-1/3 xl:w-1/4"
              style={{
                height: "60%",
                maxWidth: "100%",
              }}
              src="https://cdn.myshopyglam.com/asset/0_17115355514743_shopygram_image.webp"
            />

            <div className="flex flex-col items-center justify-center w-full lg:mx-32 xl:mx-32 sm:mx-20 md:mx-20">
              <div className="w-full">
                <h2 className="text-3xl font-semibold mb-10 textPurple text-center">
                  Log IN
                </h2>
                <div className="flex flex-col space-y-6">
                  <div className="flex space-x-4">
                    <Inputs
                      className="w-full rounded-full" // Add your custom class for input styling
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
                            &nbsp; +91 &nbsp;&nbsp;{" "}
                          </InputAdornment>
                        ),
                      }}
                      onChange={(e: ChangeEvent<HTMLInputElement>) =>
                        inputValue(e, 10)
                      }
                    />
                  </div>
                  {phoneNumberTouched && errors.phonenumber && (
                    <p className="msRedColor mb-3">{errors.phonenumber}</p>
                  )}
                  <MSButton
                    size="large"
                    text="Next"
                    onClick={submitNumber}
                    className="w-full h-59 rounded-full mt-4 bgPurple" // Add your custom class for button styling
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
                </div>
              </div>
            </div>
          {/* </div> */}
        </div>
      )}
    </>
  );
}
