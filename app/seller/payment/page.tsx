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
import { payments } from '../../../core/constant';

const goToOrderDetail = () => {
}

const SellerPayment = () => {
    return (
        <>
            <SubHeader title={payments} />
            <div className='fs-14'>
                <Box sx={{ flexGrow: 1 }}>
                    <Grid container className='p-3' >
                        <Grid item xs={8} >
                            <p>Linked Bank Account</p>
                            <strong className='fs-14'>A/C - 999999999999999999999</strong>
                        </Grid>
                        <Grid item xs={4} className='text-end'>
                            <strong className='mr-2'>&#8377; 0.000</strong>
                            <p className='fs-14'>Balance Amount</p>
                        </Grid>
                    </Grid>
                    <hr className='mx-1' />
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
                    <hr className='mx-1' />
                </Box>
                <TableContainer component={Paper}>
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
                                                <strong>Payment History</strong>
                                            </Grid>
                                            <Grid xs={2.5} className='text-center'>
                                                <strong>Transaction</strong>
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
                                                <p>Earning Order# <span>7123-554951-2509</span></p>
                                            </Grid>
                                            <Grid item xs={2.5} className='text-center m-auto'>
                                                <strong>
                                                    <p>&#8377;0.00
                                                        <span className='text-[#2dd36f]'>&nbsp;CR</span>
                                                        <span className='text-red-600'>&nbsp;DR</span>
                                                    </p>
                                                </strong>
                                            </Grid>
                                        </Grid>
                                    </Box>
                                </TableCell>
                            </TableRow>
                        </TableBody>
                    </Table>
                </TableContainer>
            </div>
        </>
    );
};

export default SellerPayment;