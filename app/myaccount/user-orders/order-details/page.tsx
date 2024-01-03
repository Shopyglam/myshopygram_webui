import React from 'react';
import SubHeader from '../../../../components/subheader/page';
import { accountOrder } from '../../../../core/constant';
import { UserOrderCard } from '../../../../components/user-order-card/page';
import Card from "@mui/material/Card";
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Order Detail',
    description: 'This is Order Detail Page',
}

const OrderDetails = () => {
    return (
        <>
            <SubHeader title={accountOrder} />
            <UserOrderCard />
            <Card className='msCardBgColor my-3 fs-13'>
                <div className='py-2.5 px-14 leading-6'>
                    <strong>Sold By : </strong> <span>{'Shopygram'}</span>
                    <strong className='float-right border-1 border-black px-2'>Visit Shop</strong>
                </div>
            </Card>
            <Card className='msCardBgColor'>
                <div className='py-2.5 px-14'>
                    <strong>Address</strong> <span>{'(Home)'}</span>
                    <p className='w-1/2'>{'12, Level 2, Dewan Center, Jogeshwari West, Mumbai 400102, Maharashtra'}</p>
                    <p className='mt-2'><strong >Contact :</strong> <span>+919999999999</span></p>
                </div>
            </Card>
            <Card className='msCardBgColor my-3'>
                <div className='py-2.5 px-14'>
                    <strong>Order Details</strong>

                    <Box sx={{ flexGrow: 1, marginTop: '10px' }}>
                        <Grid container spacing={2}>
                            <Grid item md={4}>
                                Bag Total
                            </Grid>
                            <Grid item  md={8}>
                                &#8377; {'0000'}
                            </Grid>
                        </Grid>
                        <Grid container spacing={2}>
                            <Grid item md={4}>
                                Bag Saving
                            </Grid>
                            <Grid item  md={8}>
                                &#8377;{'0000'}
                            </Grid>
                        </Grid>
                        <Grid container spacing={2}>
                            <Grid item  md={4}>
                                Delivery
                            </Grid>
                            <Grid item  md={8} >
                                &#8377; {'0000'}
                            </Grid>
                        </Grid>
                    </Box>
                    <hr className='my-2'/>
                    <Box sx={{ flexGrow: 1, marginTop: '10px' }}>
                        <Grid container spacing={2}>
                            <Grid item md={4}>
                               <strong>Total Amount</strong>
                            </Grid>
                            <Grid item md={8}>
                               <strong>&#8377;</strong> {'0000'}
                            </Grid>
                        </Grid>
                    </Box>
                </div>

            </Card>
        </>
    )
}
export default OrderDetails;