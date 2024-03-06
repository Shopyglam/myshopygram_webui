'use client'
import { FormControl, Grid, Stepper, Step, StepLabel } from "@mui/material";
import { useState } from "react";
export default function Steppers(){

    const [activeStep, setActiveStep] = useState(0);

    const handleNext = () => {
        setActiveStep((prevActiveStep) => prevActiveStep + 1);
      };
    
      const handleBack = () => {
        setActiveStep((prevActiveStep) => prevActiveStep - 1);
      };
    
      const steps = ["Register as a Seller ", "KYC", "Bank Details"]; // Customize step labels as needed
    return(
        <>
          <Stepper  activeStep={activeStep} alternativeLabel >
            {steps.map((label, index) => (
              <Step key={label}>
                <StepLabel>{label}</StepLabel>
              </Step>
            ))}
          </Stepper >
        </>
    )
}