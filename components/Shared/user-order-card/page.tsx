'use client';
import React from 'react';
import Grid from '@mui/material/Grid';
import Box from '@mui/material/Box';
import Stepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import styles from "./style.module.css";
import { Avatar } from '@mui/material';

interface DynamicUserOrderProps {
    orderStatus?: number;
    orderImg?: string;
    orderID?: string;
    date?: string;
    brandName?: string;
    description?: string;
    size?: string;
    quantity?: string;
    MRP?: string;
    sellingPrice?: string;
    discount?: string;
    saveValue?: string;
    soldName?: string;
    deliveryDate?: string;
    manageOrder?: string;
    onCardClick?: () => void;
    onTrackOrderClick?: () => void;
}

const orderSteps = ['Accepted', 'Shipped', 'Delivered'];

export const UserOrderCard: React.FC<DynamicUserOrderProps> = (
    {
        orderStatus = 1,
        orderImg = 'shopyglam',
        orderID = '9999-99999-9999',
        date = "01/01/23",
        brandName = 'Order',
        description = 'The Good Product',
        size = "XL",
        quantity = "10",
        MRP = "0000",
        sellingPrice = "0000",
        discount = "00",
        saveValue = '0000',
        soldName = 'Shopyglam',
        deliveryDate = '01 jan 2024',
        manageOrder = 'Track Order',
        onCardClick = () => { },
        onTrackOrderClick = () => { },
    }
) => {
    return (
        <>
            <div>
                <div className='mb-5'>
                    <Box sx={{ width: '100%' }}>
                        <Stepper
                            activeStep={orderStatus}
                            alternativeLabel
                            sx={{
                                '& .MuiStepConnector-alternativeLabel': {
                                    top: 10,
                                    left: 'calc(-50% + 16px)', // align line with content
                                    right: 'calc(50% + 16px)', // align line with content
                                },
                                '& .MuiStepConnector-line': {
                                    borderColor: '#7D2C42', // change line color
                                    borderTopWidth: 2, // increase line thickness
                                    borderRadius: 1, // round line corners
                                },
                                '& .MuiStepIcon-root': {
                                    color: '#7D2C42', // change step icon color
                                },
                                '& .MuiStepLabel-root': {
                                    color: '#FFFFFF', // change step label color
                                },
                                '& .MuiStepLabel-active': {
                                    color: '#7D2C42', // change active step label color
                                },
                            }}
                        >
                            {orderSteps.map((label) => (
                                <Step key={label}>
                                    <StepLabel>{label}</StepLabel>
                                </Step>
                            ))}
                        </Stepper>
                    </Box>
                </div>

                <div className="p-5 bgBlushPink max-w-4xl mx-auto my-6">
                    <div className=" gap-2 flex justify-between">
                        <div>
                            <p className="fs-13 mediumGray">26/02/2024</p>
                            <p className="font-bold fs-15 mt-3">Order ID</p>
                            <p className="fs-15">#4844458</p>
                        </div>
                        <div className="flex space-x-1 justify-center items-center">
                            <img
                                alt="Product"
                                className={styles.orderImgAlign}
                                src="https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/27_16958196854317_shopygram_image.jpg"
                            />
                            <div >
                                <div className="font-bold fs-13">Krockers</div>
                                <div className="fs-13">Black Mat With Boosted Sound</div>
                                <div className="fs-13">Black Mat With Boosted Sound</div>
                            </div>
                        </div>
                        <div className="space-y-1 text-right mt-auto mb-auto">
                            <div className="font-bold fs-15">Total Price</div>
                            <div className="fs-13 mr-2">&#8377;702</div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};
