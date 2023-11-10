import { InputAdornment } from "@mui/material"
import styles from '../login/style.module.css'
import Otps from "./otp";
import React,{useState} from "react";
import { MSButton } from "../../component/button";
import Inputs from "../../component/input";
import indiaFlag from '../../public/icons/indiaFlag.png'
import ShopygramIcon from '../../public/icons/shopygram 1.png'

export default function Logins() {
  const [otpValue, setModalOpen] = useState(false);
  const closeModal = () => {
    setModalOpen(false);
  };
function sendOtp(){
  setModalOpen(true);
}
  return (
    <>
    <div className={styles.loginContainer}>
      <div className={styles.logoWrapper}>
      <img
        src={ShopygramIcon.src} className={styles.logoImag}
      />
    </div>
      <Inputs
        className={`${styles.inputNumber} w-full rounded-full`}
        text="Number"
        placeholder="Please Enter Your Mobile number"
        type="number"
        InputProps={{
          startAdornment: <InputAdornment position="start"><img src={indiaFlag.src} alt="indiaFlag" height= "30px" width= '30px' className="m-0 p-0"/> &nbsp; +91 &nbsp; </InputAdornment>,
        }}
        
      />
      <MSButton
        size="large"
        color="msSecondaryBgColor"
        text="Next"
        onClick={sendOtp}
        className="w-full h-59 rounded-full bg-[#385F69]"
              />
        <Otps open={otpValue} onClose={closeModal}/>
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
