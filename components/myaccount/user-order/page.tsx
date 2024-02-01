'use client'
import React from 'react';
import SubHeader from '../../../components/subheader/page';
import { accountOrder } from '../../../core/constant';
import { USER_ORDER_DETAILS } from '../../../core/routes';
import { redirect } from "next/navigation"; 
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Grid from '@mui/material/Grid';

const UserOrders = () => {
    const goToProductDetail = () => {
        redirect(USER_ORDER_DETAILS);
    };

    const onTrackOrderClick = () => {
        console.log("Track Order clicked!");
    }

    return (
        <>
            <SubHeader title={accountOrder} />

            <Box sx={{ flexGrow: 1 }}>
                <Grid container spacing={2}>
                    <Grid item xs={3}>
                        <div>

                        </div>
                        Lorem ipsum, dolor sit amet consectetur adipisicing elit. Accusamus optio tenetur odit consequatur sequi, cupiditate, facilis odio laboriosam eum quam aliquam dignissimos ducimus, iste similique accusantium vero natus excepturi ipsam.
                    </Grid>
                    <Grid item xs={5.6}>
                        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Natus impedit molestiae laborum ex similique, id dolore, commodi vel deserunt dicta ab quia culpa est ipsum et recusandae, iste earum veritatis!
                    </Grid>
                    {/* <Grid item xs={5.5}>
                    </Grid> */}
                </Grid>
            </Box>
        </>
    );
}

export default UserOrders;
