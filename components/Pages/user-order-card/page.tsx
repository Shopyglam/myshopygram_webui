'use client';
import React from 'react';
import Card from "@mui/material/Card";
import Grid from '@mui/material/Grid';
import Box from '@mui/material/Box';
import Stepper from '@mui/material/Stepper';
import Step from '@mui/material/Step';
import StepLabel from '@mui/material/StepLabel';
import styles from "./style.module.css";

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

const steps = ['Accepted', 'Shipped', 'Delivered'];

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
                <div className='mb-3'>
                    <Box>
                        <Stepper activeStep={orderStatus} >
                            {steps.map((label) => (
                                <Step key={label}>
                                    <StepLabel>{label}</StepLabel>
                                </Step>
                            ))}
                        </Stepper>
                    </Box>
                </div>

                <div className="py-4 fs-14 msOrderHeaderBgColor" onClick={onCardClick}>
                    <Box sx={{ flexGrow: 1 }}>
                        <Grid container className='px-6'>
                            <Grid item xs={3}>
                                    <p className="font-semibold">Order ID</p>
                            </Grid>
                            <Grid item xs={6}>
                            </Grid>
                            <Grid item xs={3}>
                                <div className="flex flex-col items-end">
                                    <p className="font-semibold">Total Price</p>
                                </div>
                            </Grid>
                        </Grid>
                    </Box>
                    <Box sx={{ flexGrow: 1 }}>
                        <Grid container className='px-6'>
                            <Grid item xs={3} className='m-auto'>
                                    <p className="font-bold">Order #4844458</p>
                            </Grid>
                            <Grid item xs={6}>
                                <div className='flex'>
                                <img
                                        alt="Product"
                                        className={styles.orderImgAlign}
                                        src="https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/27_16958196854317_shopygram_image.jpg"
                                    />
                                      <span>black Mat with Boosted sound black Mat with Boosted sound</span>
                                </div>
                            </Grid>
                            <Grid item xs={3} className=' m-auto'>
                                <div className="flex flex-col items-end pr-4">
                                    <p className="font-bold">&#8377; 702</p>
                                </div>
                            </Grid>
                        </Grid>
                    </Box>
                </div>
            </div>

        </>
    );
};
