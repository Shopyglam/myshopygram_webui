'use client'

import React from 'react';
import { Stepper, Step, StepLabel, Button } from '@mui/material';
import SellerRegistration from '@/components/Pages/seller/registration/page';
import BackDetails from '@/components/Pages/seller/registration/bank-detail/page';
import KYC from '@/components/Pages/seller/registration/kyc/page';
const StepperExample: React.FC = () => {
    const [activeStep, setActiveStep] = React.useState(0);

    const handleStepChange = (step: number) => {
        setActiveStep(step);
    };

    return (
        <div>
            <Stepper activeStep={activeStep} alternativeLabel>
                <Step key="Seller">
                    <StepLabel>Seller</StepLabel>
                </Step>
                <Step key="BankDetail">
                    <StepLabel>Bank Detail</StepLabel>
                </Step>
                <Step key="KYCDetail">
                    <StepLabel>KYC Detail</StepLabel>
                </Step>
            </Stepper>
            {activeStep === 0 && <SellerRegistration/>}
            {activeStep === 1 && <BackDetails/>}
            {activeStep === 2 &&  <KYC/>}

            <div className='float-right'>
                <Button disabled={activeStep === 0} onClick={() => handleStepChange(activeStep - 1)}>Back</Button>
                <Button disabled={activeStep === 2} onClick={() => handleStepChange(activeStep + 1)}>Next</Button>
            </div>
        </div>
    );
};

export default StepperExample;
