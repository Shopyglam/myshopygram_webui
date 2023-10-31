import React, { useState } from 'react';
import OTPInput from 'react-otp-input';
import styles from '../login/otp.module.css';
import Modal from '@mui/material/Modal';
// import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import Buttons from '../../component/Button';
import Toolbar from '@mui/material/Toolbar';
import IconButton from '@mui/material/IconButton';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import Typography from '@mui/material/Typography';

export default function Otps(props:any) {
    const rootRef = React.useRef<HTMLDivElement>(null);
    const [otp, setOtp] = useState('');
    const handleOtpChange = (otp:any) => {
        setOtp(otp);
      };
      const handleSubmit = () => {
        // You can handle OTP submission here, e.g., sending it to a server for verification
        console.log('Entered OTP:', otp);
      };
  
    return (
        <div >
      <Modal
        open={props.open}
        aria-labelledby="server-modal-title"
        aria-describedby="server-modal-description"
        sx={{
          display: 'flex',
          p: 1,
          alignItems: 'center',
          justifyContent: 'center',
        }}
        container={() => rootRef.current}
      >
        <Box
          sx={{
            position: 'relative',
            width: 450,
            height:400,
            bgcolor: 'background.paper',
            boxShadow: (theme) => theme.shadows[5],
            p: 2,
          }}
        >
          <Toolbar>
        <IconButton
          edge="start"
          color="inherit"
          aria-label="back"
          onClick={props.onClose}
        >
          <ArrowBackIcon />
        </IconButton>
        <Typography variant="h6" component="div">
          Verify your number
        </Typography>
      </Toolbar>
           <button onClick={props.onClose} className={styles.closeButton}>
            X
          </button>
         <h3 className='mb-2'>
            <strong>Enter the 5-digit code</strong>
          </h3>
          <div className='mb-2'>
          <span >Sent to +91-{'7028695046'}</span>
          &nbsp;<a
            className={styles.customAnchor}
            href="javascript:void(0)"
            
            >Edit</a>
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
            textAlign:"center",
            alignItems:"center",
            justifyContent:"center",

          }}
      />
      <p  className='mt-2' >You Can Resend OTP in: <strong>{2}</strong> Seconds</p>
    <a className={`${styles.customAnchor} ${styles.ResendOtp}`}>Resend Code</a><br />
    <Buttons
        size="larg"
        width="100%"
        height="44px"
        variant="contained"
        color="#385F69"
        radius="18px" className={`${styles.customBtn} w-96`} name="Verify number" />
        </Box>
      </Modal>
    {/* </Box> */}
    </div>
    );
  }