'use client';
import { Card, CardContent, Grid } from "@mui/material";
import React from "react";
import { MSButton } from "../button/page";

export default function OrderDetailsCard() {
  return (
    <>
      <Card className="mslightBlueBgColor ">
        <CardContent>
          <h1 className="font-bold mb-2">Order Details</h1>
          <Grid container>
            <Grid xs={6}>Total MRP</Grid>
            <Grid xs={6} className="text-center">
              ₹5,996
            </Grid>
            <Grid xs={6}>Discount MRP</Grid>
            <Grid xs={6} className="text-center">
              -₹3,188
            </Grid>
            <Grid item xs={6}>
              Delivery
            </Grid>
            <Grid item xs={6} className="text-center">
              free
            </Grid>
            <hr className="w-full" />
            <div className="font-bold w-full inline-flex my-3">
              <Grid item xs={6}>
                Total Amount
              </Grid>
              <Grid item xs={6} className="text-center">
                ₹2,808
              </Grid>
            </div>
          </Grid>
          <div>
            <MSButton
              text="Process To Pay"
              color="msSecondaryBgColor"
              className="w-full"
            />
          </div>
        </CardContent>
      </Card>
    </>
  );
}
