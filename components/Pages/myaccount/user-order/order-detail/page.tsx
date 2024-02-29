"use client"
import React from 'react';
import SubHeader from '../../../../Shared/subheader/page';
import { accountOrder, useIsMobile } from '../../../../../core/constant';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import { Button, Card, CardContent } from '@mui/material';
import style from './style.module.css'
import { UserOrderCard } from '@/components/Shared/user-order-card/page';
import { MSButton } from '@/components/Shared/button/page';
import Dropdowns from '@/components/Shared/dropdown/page';

const OrderDetails = () => {
    const isMobile = useIsMobile();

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
                        <hr className='msLightGrayColor my-3' />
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
                        <p>Order ID: {444444}/Track/Cancel</p>
                    </div>
                    <div className={`${style.orderOutSide} px-8 py-6`}>
                        <div>
                            <Box sx={{ flexGrow: 1 }}>
                                <Grid container spacing={2}>
                                    <Grid item xs={7.2} className='w-full'>
                                        <UserOrderCard />
                                        <div className="flex bgBlushPink leading-5 flex-col md:flex-row justify-between items-center px-4 fs-15 mb-6">
                                            <div className={`${style.estimatedData} mb-2 md:mb-0 mediumGray py-2`}>
                                                <div >Estimated Delivery by :</div>
                                                <div >22 Mar 2024</div>
                                            </div>
                                            <div className={`${style.buttons} space-x-6 sm:flex-row`}>
                                                <MSButton
                                                    text='Track'
                                                    color='bgRedMaroon'
                                                    className='h-7 px-11 my-2'
                                                />
                                                <MSButton
                                                    text='Cancel'
                                                    color='bgRedMaroon'
                                                    className='h-7 px-11 my-2'
                                                />
                                            </div>
                                        </div>

                                        <div className="bgBlushPink p-1 px-4 flex justify-between items-center mb-6">
                                            <p>
                                                <span className="fs-15 font-semibold">Sold By : </span>
                                                <span className="fs-15">The Fancy Label</span>
                                            </p>
                                            <p className="fs-14 font-semibold textPurple py-2 rounded">
                                                Visit shop
                                            </p>
                                        </div>

                                        <div className="bgBlushPink py-2 px-4 my-3 fs-15 mb-6">
                                            <h3 className="font-semibold">Address for Pick-up</h3>
                                            <p className='my-4'>12, Level 2, Dewan Center, Jogeshwari West, Mumbai 400102, Maharashtra </p>
                                            <span className="font-semibold">Contact</span> : <span>9768103825</span>
                                        </div>

                                            <div className="bgBlushPink p-4 sm:p-4 md:max-w-2xl">
                                                <div className="mb-4 fs-16 font-semibold">Reason For Cancel</div>
                                                <div className="grid gap-5">
                                                    <div className="md:col-span-2">
                                                        <Dropdowns
                                                           className='w-full'
                                                           labelName='Reason'
                                                           options={['No longer needed','No longer needed','Other']}
                                                        />
                                                    </div>
                                                </div>
                                                <div className='mt-6 text-right'>
                                                    <MSButton
                                                        className='h-7 px-12 rounded-full fs-13 '
                                                        text="Cancel Order"
                                                        color='bgRedMaroon'
                                                    />
                                                </div>
                                            </div>

                                    </Grid>
                                    <Grid item xs={4.8}>
                                        <div className="w-full bgBlushPink leading-9 rounded-lg">
                                            <CardContent className='py-4 px-5'>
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
