"use client"
import React from 'react';
import SubHeader from '../../../components/subheader/page';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import { accountPayments } from '../../../core/constant';
import style from './style.module.css'
import { Paper, TableContainer, useMediaQuery } from '@mui/material';

const goToOrderDetail = () => {
}
const paymentsData = [
    {
        date: '28 Oct 23',
        type: 'COD',
        order: 'Order#7125-689229-6238',
        amount: '11.00',
        paymentStatus: 1
    },
    {
        date: '28 Oct 23',
        type: 'GPAY',
        order: 'Order#7125-689229-6238',
        amount: '67.00',
        paymentStatus: 2
    },
    {
        date: '28 Oct 23',
        type: 'COD',
        order: 'Order#7125-689229-6238',
        amount: '11.00',
        paymentStatus: 1
    },
    {
        date: '28 Oct 23',
        type: 'GPAY',
        order: 'Order#7125-689229-6238',
        amount: '51.00',
        paymentStatus: 2
    },
    {
        date: '28 Oct 23',
        type: 'COD',
        order: 'Order#7125-689229-6238',
        amount: '11.00',
        paymentStatus: 1
    },
    {
        date: '28 Oct 23',
        type: 'GPAY',
        order: 'Order#7125-689229-6238',
        amount: '22.00',
        paymentStatus: 2
    },
];

const UserPayment = () => {
    const isMobile = useMediaQuery('(max-width:767px)');
    return (
        <>
            {isMobile ? (
                <div>
                    <SubHeader title={accountPayments} />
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
                                            <div>
                                                {paymentsData.map((payment, index) => (
                                                    <div key={index} className='my-3'>
                                                        <Grid container>
                                                            <Grid item xs={2} className='m-auto pl-2'>
                                                                {index + 1}
                                                            </Grid>
                                                            <Grid item xs={7.5}>
                                                                <p>{payment.date}</p>
                                                                <p>Payment for Order# <span>{payment.order}</span></p>
                                                                <p>Method - <span className='fs-15 text-[#2dd36f] font-bold'>{payment.type}</span></p>
                                                            </Grid>
                                                            <Grid item xs={2.5} className='text-center m-auto'>
                                                                <strong>
                                                                    {payment.paymentStatus === 1 ? (
                                                                        <p className='text-[#2dd36f] text-lg'>&#10004;</p>
                                                                    ) : (
                                                                        <p className='text-red-600 text-lg'>&#215;</p>
                                                                    )}
                                                                </strong>
                                                            </Grid>
                                                        </Grid>
                                                    </div>
                                                ))}
                                            </div>
                                        </Box>
                                    </TableCell>
                                </TableRow>
                            </TableBody>
                        </Table>
                    </TableContainer>
                </div>
            ) : (
                <div>
                    <SubHeader title={accountPayments} />
                    <div className={`border my-5 w-4/5 m-auto rounded-lg ${style.paymentData}`}>
                        <div className='fs-14 p-5'>
                            <div className='msOrderHeaderBgColor'>
                                <Box sx={{ flexGrow: 1 }}>
                                    <Grid container className='py-2 px-8 leading-7 ' >
                                        <Grid item xs={8} >
                                            <p className='font-semibold pl-5'>08</p>
                                            <p className='fs-14'>Total Orders</p>
                                        </Grid>
                                        <Grid item xs={4} className='text-end'>
                                            <strong className='pr-4 fs-15'>&#8377; 0.000</strong>
                                            <p className='fs-14'>Total Spent</p>
                                        </Grid>
                                    </Grid>
                                </Box>
                            </div>
                            <p className='font-semibold px-8 pt-8 pb-4 fs-15'>Payments History</p>
                            <hr className='msLightGrayColor' />

                            <Table>
                                <TableHead>
                                    <TableRow>
                                        <TableCell >Sr.No</TableCell>
                                        <TableCell >Date</TableCell>
                                        <TableCell >Type</TableCell>
                                        <TableCell >Order</TableCell>
                                        <TableCell >Amount</TableCell>
                                    </TableRow>
                                </TableHead>
                                <TableBody>
                                    {paymentsData.map((payment, index) => (
                                        <TableRow key={index}>
                                            <TableCell className="border-none">{index + 1}</TableCell>
                                            <TableCell className="border-none">{payment.date}</TableCell>
                                            <TableCell className="border-none">{payment.type}</TableCell>
                                            <TableCell className="border-none">{payment.order}</TableCell>
                                            <TableCell className="border-none">
                                                &#8377; {payment.amount}
                                                {payment.paymentStatus === 1 ? (
                                                    <span className='text-[#82B096]'>&nbsp;Cr</span>
                                                ) : (
                                                    <span className='text-red-600'>&nbsp;Dr</span>
                                                )}
                                            </TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default UserPayment;