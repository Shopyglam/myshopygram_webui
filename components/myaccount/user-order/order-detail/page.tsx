"use client"
import React from 'react';
import SubHeader from '../../../subheader/page';
import { accountOrder } from '../../../../core/constant';
import { UserOrderCard } from '../../../user-order-card/page';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import { Button, Card, CardContent } from '@mui/material';
import style from './style.module.css'
import { useMediaQuery } from '@mui/material';

const OrderDetails = () => {
    const isMobile = useMediaQuery('(max-width:767px)');

    return (
        <>
            {isMobile ? (
                <>
                    <SubHeader title={accountOrder} />


                    <Card className="flex items-center justify-between p-4 my-3">
                        <div> 
                            <span className="font-semibold">Sold by : </span> 
                            <span> Damini Creator</span> 
                        </div>
                        <Button className="text-xs border">
                            Visit shop
                        </Button>
                    </Card>
                    <Card className="p-4">
                        <div className="font-semibold mb-2">Delivery Address</div>
                        <div className="text-sm p-1">
                            <div className="font-semibold">Work</div>
                            <div>Solapur,Pune, Main Road Pune, Pune, Maharashtra, 413305</div>
                            <div className='mt-3'> <span className="font-semibold">Contact : </span> 9096949202</div>
                        </div>
                    </Card>
                    <Card className="p-4 my-3">
                        <div className="font-semibold mb-2">Order Details</div>
                        <div className="text-sm">
                            <div className="flex justify-between p-1">
                                <div>MRP</div>
                                <div>&#8377;940</div>
                            </div>
                            <div className="flex justify-between p-1">
                                <div>Saving</div>
                                <div>&#8377;664</div>
                            </div>
                            <div className="flex justify-between p-1">
                                <div>Delivery</div>
                                <div>&#8377;0</div>
                            </div>
                        </div>
                        <hr  className='msLightGrayColor my-3'/> 
                        <div className="flex justify-between font-semibold mt-3">
                            <div>Total Amount:</div>
                            <div>&#8377;276</div>
                        </div>
                    </Card>
                </>

            ) : (
                <>
                    <SubHeader title={accountOrder} />
                    <div className=' my-5 px-4'>
                        <p><p>Order ID: {444444}/Track/Cancel</p></p>
                    </div>
                    <div className={style.orderOutSide}>
                        <div className='p-4'>
                            <Box sx={{ flexGrow: 1 }}>
                                <Grid container spacing={2}>
                                    <Grid item xs={8.5}>
                                        <UserOrderCard />
                                        <div className="msOrderHeaderBgColor py-2 px-6 my-3 fs-15">
                                            <h3 className="font-semibold">Address for Pick-up</h3>
                                            <p className='my-4'>12, Level 2, Dewan Center, Jogeshwari West, Mumbai 400102, Maharashtra </p>
                                            <span className="font-semibold">Contact</span> : <span>9768103825</span>
                                        </div>
                                        <div className="msOrderHeaderBgColor py-2 px-6 my-3 fs-14">
                                            <p >Estimated Delivery by</p>
                                            <p>22 Mar 2024</p>
                                        </div>
                                    </Grid>
                                    <Grid item xs={3.5}>
                                        <div className="w-full msBgGrayColor leading-9 rounded-lg">
                                            <CardContent className='py-4 px-8'>
                                                <h2 className="font-semibold">Order Details</h2>
                                                <div className="mb-4">
                                                    <div className="flex justify-between">
                                                        <p>Total MRP</p>
                                                        <p>&#8377; 5,996</p>
                                                    </div>
                                                    <div className="flex justify-between">
                                                        <p>Discount MRP</p>
                                                        <p>&#8377; 3,188</p>
                                                    </div>
                                                    <div className="flex justify-between">
                                                        <p>Delivery</p>
                                                        <p>Free</p>
                                                    </div>
                                                </div>
                                                <hr className='msLightGrayColor' />
                                                <div className="pt-4 mb-6">
                                                    <div className="flex justify-between font-semibold">
                                                        <p>Total Amount</p>
                                                        <p>&#8377;2,808</p>
                                                    </div>
                                                </div>
                                                <div>
                                                    <h3 className="font-semibold mb-4">Payment details</h3>
                                                    <div className="flex justify-between mb-2">
                                                        <p>Payment Method</p>
                                                        <p>COD</p>
                                                    </div>
                                                    <div className="flex justify-between mb-2">
                                                        <p>Subtotal</p>
                                                        <p>&#8377; 5,996</p>
                                                    </div>
                                                    <div className="flex justify-between mb-2">
                                                        <p>Discount</p>
                                                        <p>&#8377; 3188</p>
                                                    </div>
                                                    <hr className='msLightGrayColor' />
                                                    <div className="pt-4">
                                                        <div className="flex justify-between font-semibold">
                                                            <p>Total</p>
                                                            <p>&#8377; 2808</p>
                                                        </div>
                                                    </div>
                                                </div>
                                            </CardContent>
                                        </div>
                                    </Grid>
                                </Grid>
                            </Box>
                        </div>
                    </div>
                </>
            )}
        </>
    )
}

export default OrderDetails;
