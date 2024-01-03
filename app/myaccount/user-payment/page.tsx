import React from 'react';
import SubHeader from '../../../components/subheader/page';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import { accountPayments } from '../../../core/constant';
import OrderDetailsCard from '../../../components/order-details-card/page';
import DeliveryAddress from '../../../components/delivery-address/page';

const goToOrderDetail = () => {
}

const UserPayment = () => {
    return (
        <>
            <SubHeader title={accountPayments}/>
            <Box sx={{ flexGrow: 1 }}>
                <Grid container className='p-3 bg-[#EAEAEA]' >
                    <Grid item xs={8} >
                        <strong>10</strong>
                        <p className='fs-14'>Total Orders</p>
                    </Grid>
                    <Grid item xs={4} className='text-end'>
                        <strong className='mr-2'>&#8377;1000</strong>
                        <p className='fs-14'>Total Spent</p>
                    </Grid>
                </Grid>
                {/* <hr className='mx-1' /> */}
                {/* <Grid container className='px-1.5 py-3 hover:bg-gray-100' onClick={goToOrderDetail}>
                    <Grid item xs={8} className='fs-14'>
                        <p>11 Jan 2022</p>
                        <p>Payment for Order# <span>7123-588178-8017</span></p>
                        <p>Method - <span className='fs-15 text-[#2dd36f] font-bold'>COD</span></p>
                    </Grid>
                    <Grid item xs={4} className='text-center'>
                        <strong>
                            <p className='text-red-600 text-lg'>&#215;</p>
                            <p className='text-[#2dd36f]'>&#10004;</p>
                        </strong>
                    </Grid>
                </Grid> */}
                {/* <hr className='mx-1' /> */}
            </Box>
            <TableContainer component={Paper} className='msCardBgColor mt-2'>
                <Table aria-label="simple table">
                    <TableHead>
                        <TableRow>
                            <TableCell className='p-3.5'>
                                <Box sx={{ flexGrow: 1 }} >
                                    <Grid container>
                                        <Grid xs={2}>
                                            <strong>Sr.No</strong>
                                        </Grid>
                                        <Grid xs={7.5} >
                                            <strong>Order Detail</strong>
                                        </Grid>
                                        <Grid xs={2.5} className='text-center'>
                                            <strong>Order Status</strong>
                                        </Grid>
                                    </Grid>
                                </Box>
                            </TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        <TableRow className='hover:bg-gray-100'>
                            <TableCell className='p-3.5' onClick={goToOrderDetail}>
                                <Box sx={{ flexGrow: 1 }}>
                                    <Grid container>
                                        <Grid item xs={2} className='m-auto pl-2'>
                                            1
                                        </Grid>
                                        <Grid item xs={7.5}>
                                            <p>11 Jan 2022</p>
                                            <p>Payment for Order# <span>7123-588178-8017</span></p>
                                            <p>Method - <span className='fs-15 text-[#2dd36f] font-bold'>COD</span></p>
                                        </Grid>
                                        <Grid item xs={2.5} className='text-center m-auto'>
                                            <strong>
                                                <p className='text-red-600 text-lg'>&#215;</p>
                                                <p className='text-[#2dd36f] text-lg'>&#10004;</p>
                                            </strong>
                                        </Grid>
                                    </Grid>
                                </Box>
                            </TableCell>
                        </TableRow>
                    </TableBody>
                </Table>
            </TableContainer>
                <DeliveryAddress/>
            <OrderDetailsCard/>
        </>
    );
};

export default UserPayment;