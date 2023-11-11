import Inputs from "../../component/input";
import { MSButton } from "../../component/button";
import { InputAdornment } from "@mui/material"
import styles from '../login/style.module.css'
import Otps from "./otp";
import React, { useState } from "react";

export default function Logins(props: any) {
  const [otpValue, setModalOpen] = useState(false);
  const closeModal = () => {
    setModalOpen(false);
  };
  const indiaFlag = "/public/icons/indiaFlag.png";
  function sendOtp() {
    setModalOpen(true);
  }
  return (
    <div className={styles.loginContainer}>
      <div className={styles.logoWrapper}>
        <img
          src="https://nonprod-shopy-assets.s3.ap-south-1.amazonaws.com/logo/shopygram+logo+with+name+blue.png" className={styles.logoImag}
        />
      </div>
      <Inputs
        // height="30px"
        className={`${styles.inputNumber} w-full rounded-full`}
        text="Number"
        placeholder="Please Enter Your Mobile number"
        // variant="outlined"
        type="number"
        // size="small"
        InputProps={{
          startAdornment: <InputAdornment position="start"><img src={indiaFlag} alt="indiaFlag" height="30px" width='30px' /> &nbsp; +91</InputAdornment>,
        }}

      />
      <MSButton
        size="large"
        color="msSecondaryBgColor"
        text="Next"
        onClick={sendOtp}
        // className="w-full h-59 rounded-full bg-[#385F69]"
      />
      <Otps open={otpValue} onClose={closeModal} />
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
  );
}
