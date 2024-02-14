import React from 'react';
import SubHeader from '../../../components/subheader/page';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import { payments } from '../../../core/constant';
import style from './style.module.css';

const goToOrderDetail = () => { };

const SellerPayment = () => {
    const paymentsData = [
        {
            date: '28 Oct 23',
            type: 'Earning',
            order: 'Order#7125-689229-6238',
            amount: '11.00',
            paymentStatus: 1
        },
        {
            date: '28 Oct 23',
            type: 'Earning',
            order: 'Order#7125-689229-6238',
            amount: '67.00',
            paymentStatus: 2
        },
        {
            date: '28 Oct 23',
            type: 'Earning',
            order: 'Order#7125-689229-6238',
            amount: '11.00',
            paymentStatus: 1
        },
        {
            date: '28 Oct 23',
            type: 'Earning',
            order: 'Order#7125-689229-6238',
            amount: '51.00',
            paymentStatus: 2
        },
        {
            date: '28 Oct 23',
            type: 'Earning',
            order: 'Order#7125-689229-6238',
            amount: '11.00',
            paymentStatus: 1
        },
        {
            date: '28 Oct 23',
            type: 'Earning',
            order: 'Order#7125-689229-6238',
            amount: '22.00',
            paymentStatus: 2
        },
    ];

    return (
        <>
            <SubHeader title={payments} />
            <div className={`border my-5 w-4/5 m-auto rounded-lg ${style.paymentData}`}>
                <div className='fs-14 p-5'>
                    <div className='msOrderHeaderBgColor'>
                        <Box sx={{ flexGrow: 1 }}>
                            <Grid container className='py-2 px-8 leading-7 ' >
                                <Grid item xs={8} >
                                    <p>Linked Bank Account</p>
                                    <strong className='fs-14'>A/C - 999999999999999999999</strong>
                                </Grid>
                                <Grid item xs={4} className='text-end'>
                                    <strong className='mr-2 fs-15'>&#8377; 0.000</strong>
                                    <p className='fs-14'>Balance Amount</p>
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
        </>
    );
};

export default SellerPayment;
