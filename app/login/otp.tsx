import React, { useEffect, useState } from "react";
import OTPInput from "react-otp-input";
import styles from "../login/otp.module.css";
import Modal from "@mui/material/Modal";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import IconButton from "@mui/material/IconButton";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import Typography from "@mui/material/Typography";
import { MSButton } from "../../components/Shared/button/page";
// import {
//   Verify_Otp_MUTATION,
//   User_REGISTER_MUTATION,
// } from "../../graphql/mutation";
import { useMutation } from "@apollo/client";
import { useRouter } from "next/navigation";
import {client0} from "../../appolloClient";
import { verifyOtps } from "../../services/verifyOtp";
import { userReg } from "../../services/userRegister";
import { User_REGISTER_MUTATION } from "@/graphql/mutations/users";
import { SEND_OTP_MUTATION, Verify_Otp_MUTATION } from "@/graphql/mutations/authUser";
import { sendOtp } from "@/services/sendOtp";
interface otpDynamicData {
  open?: boolean;
  onClose?: () => void;
  phoneNumber?: string;
}
export default function Otps(props: otpDynamicData) {
  const router = useRouter();
  const rootRef = React.useRef<HTMLDivElement>(null);
  const [otp, setOtp] = useState("");
  const [isOtpValid, setIsOtpValid] = useState(false);

  const handleOtpChange = (otp: string) => {
    setOtp(otp);
    setIsOtpValid(otp.length === 5);
  };

  // const [sendOtpMutation] = useMutation(Verify_Otp_MUTATION);
  const [registerFirstUserMutation] = useMutation(User_REGISTER_MUTATION, { client: client0 })

  const [verifyOtpMutation] = useMutation (Verify_Otp_MUTATION, { client: client0 })
  const handleSubmit = async () => {
    let apicall = verifyOtps(props.phoneNumber, otp, verifyOtpMutation);
    apicall.then((x) => {
      localStorage.setItem("Token",x.data.verifyOtp.token);
      
    });
    let checkUser: any = localStorage.getItem("presentOrNot");
    if (checkUser == "true") {
      router.push("/myaccount");
    } else {
      const userRegisters = userReg(
        props.phoneNumber,
        registerFirstUserMutation
      );
      userRegisters.then((x)=>{
        router.push("/myaccount");
      })
    }
  };

  const [time, setTime] = useState(30);
  const [isTimerRunning, setIsTimerRunning] = useState(true);
  useEffect(() => {
    console.log('hii');
    
    let interval: any;
    if (isTimerRunning) {
      interval = setInterval(() => {
        setTime((prevTime) => {
          if (prevTime > 1) {
            return prevTime - 1;
          } else {
            clearInterval(interval);
            setIsTimerRunning(false);
            return 30;
          }
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isTimerRunning]);


// resend otp api call
  const [sendOtpMutation] = useMutation(SEND_OTP_MUTATION);
  const toggleTimer = () => {
    const sendOtps = sendOtp(props.phoneNumber, sendOtpMutation);
    sendOtps.then((x) => {
      console.log(x);
    });

    setTime(30); // Reset the timer to 30 seconds
    setIsTimerRunning((prevState) => !prevState);
  };
  return (
    <div>
      <Modal
        open={props.open ?? false}
        aria-labelledby="server-modal-title"
        aria-describedby="server-modal-description"
        sx={{
          display: "flex",
          p: 1,
          alignItems: "center",
          justifyContent: "center",
        }}
        container={() => rootRef.current}
      >
        <Box
          sx={{
            position: "relative",
            width: 650,
            height: 400,
            bgcolor: "background.paper",
            boxShadow: (theme) => theme.shadows[5],
            p: 2,
          }}
        >
          <Toolbar>
            <IconButton
              className="p-0"
              edge="start"
              color="inherit"
              aria-label="back"
              onClick={props.onClose}
            >
              <ArrowBackIcon />
            </IconButton>
            <Typography
              variant="h6"
              className="text-neutral-950 ml-2"
              component="div"
            >
              Verify your number
            </Typography>
          </Toolbar>
          <h3 className="mb-2">
            <strong>Enter the 5-digit code</strong>
          </h3>
          <div className="mb-2">
            <span>Send to +91-{props.phoneNumber}</span>
            &nbsp;
            <a
              className={`${styles.customAnchor} msSecondaryColor`}
              onClick={props.onClose}
            >
              Edit
            </a>
          </div>
          <OTPInput
            value={otp}
            onChange={handleOtpChange}
            numInputs={5}
            renderInput={(props) => <input {...props} />}
            shouldAutoFocus={true}
            inputStyle={{
              width: "1.5em",
              height: "1.5em",
              margin: "0px auto",
              fontSize: "2em",
              borderRadius: 4,
              border: "2px solid rgba(0,0,0,0.3)",
              textAlign: "center",
              alignItems: "center",
              justifyContent: "center",
            }}
          />
          <div className="my-5">
            {isTimerRunning ? (
              <p className="ion-text-left">
                You Can Resend OTP in: <strong>{time}</strong> Seconds
              </p>
            ) : (
              <div
                className="msSecondaryTextColor"
                // onClick={toggleTimer}
              >
                Resend OTP   <span onClick={toggleTimer} style={{color:'#7D2C42', cursor: 'pointer', border: '1px solid rgba(49, 115, 227, 0.2)', padding: '8px 6px', borderRadius: '6px'}}>via SMS</span> or <span style={{color:' #7D2C42', cursor: 'pointer', border: '1px solid rgba(49, 115, 227, 0.2)', padding: '8px 6px', borderRadius: '6px'}} onClick={toggleTimer}>via <img src="https://cdn.myshopyglam.com/asset/0_17131743072719_shopygram_image.webp" alt="whatsapp-icon" height="15px" style={{marginTop: '-2px', marginLeft: '3px',height:'15px',display: 'inline-block'}}/></span>
              </div>
            )}
          </div>

          <br />
          <div className="mx-5" style={{    justifyContent: 'center',
    display: 'flex'}}>
          <MSButton
            size="large"
            variant="contained"
            color="bgRedMaroon"
            className={`${styles.customBtn} w-full rounded-full text-center align-item-center justify-center `}
            text="Verify number"
            onClick={handleSubmit}
            disabled={!isOtpValid}
          />
          </div>
         
        </Box>
      </Modal>
      {/* </Box> */}
    </div>
  );
}
