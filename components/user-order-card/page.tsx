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
        orderImg = 'shopygram',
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
        soldName = 'Shopygram',
        deliveryDate = '01 jan 2024',
        manageOrder = 'Track Order',
        onCardClick = () => { },
        onTrackOrderClick = () => { },
    }
) => {
    return (
        <>
            <Card className="fs-14 msCardBgColor">
                <div>
                    <Box sx={{ padding: '8px' }}>
                        <Stepper activeStep={orderStatus} >
                            {steps.map((label) => (
                                <Step key={label}>
                                    <StepLabel>{label}</StepLabel>
                                </Step>
                            ))}
                        </Stepper>
                    </Box>
                </div>

                <div className="p-3" onClick={onCardClick}>
                    <Box sx={{ flexGrow: 1 }}>
                        <Grid container spacing={2}>
                            <Grid item xs={2} className={styles.imgBox}>
                                <img
                                    src={orderImg}
                                    alt="Shopygram"
                                    className={styles.orderImage}
                                />
                            </Grid>
                            <Grid item xs={10}>
                                <div>
                                    <Grid item xs>
                                        <p className='my-1'>
                                            <span>Order# {orderID}</span>
                                            <span className='float-right'>Date : {date}</span>
                                        </p>
                                        <p className='my-1'>{brandName}</p>
                                        <p className='my-1'>{description}</p>
                                        <p className='my-1'>
                                            <span>Size {size} </span>
                                            <span>Qty {quantity}</span>
                                        </p>
                                        <p className='my-1'>
                                            <span className="text-xs">
                                                <span>
                                                    <strong>
                                                        &#8377;{MRP}
                                                    </strong>
                                                </span>
                                                &nbsp;&nbsp;&nbsp;
                                                <span>
                                                    <s>&#8377;{sellingPrice}</s>
                                                </span>
                                                &nbsp;&nbsp;&nbsp;
                                                <span className="text-[#FF0000]">
                                                    &#8377;{discount}<span>&#37; off</span>
                                                </span>
                                            </span>
                                        </p>
                                        <p className='my-1 fs-12'>
                                            You save Rs {saveValue}
                                        </p>
                                        <p className='my-1 fs-12'>
                                            sold by : {soldName}
                                        </p>
                                    </Grid>
                                </div>
                            </Grid>
                        </Grid>
                    </Box>
                </div>
                <div className={styles.subEvents}>
                    <Box sx={{ flexGrow: 1 }}>
                        <Grid container spacing={2} className="m-auto">
                            <Grid item xs={7.5} className="p-0 border-r-2 border-black" >
                                <p className='cursor-pointer'>
                                    Estimated Delivery by : {deliveryDate}
                                </p>
                            </Grid>
                            <Grid item xs={4.5} className="p-0" onClick={onTrackOrderClick}>
                                <p className={styles.subEventsLayout}>
                                    {manageOrder}
                                </p>
                            </Grid>
                        </Grid>
                    </Box>
                </div>
            </Card>
        </>
    );
};
