import React from "react";
import SubHeader from "../../../component/subheader";
import PaymentCard from "../../../component/payment-card";
import { Grid } from "@mui/material";
import { AddressListCard } from "../../../component/address-list-card";

export default function PaymentType() {
  return (
    <>
      <SubHeader title="Payment Type" />
      <Grid className="inline-flex w-full">
        <Grid xs={6}>
          <PaymentCard text="Credit / Debit Card" />
          <PaymentCard text="UPI" />
          <PaymentCard text="Net Banking" />
          <PaymentCard text="Wallet" />
          <PaymentCard text="Cash on Delivery" className="w-full"/>
        </Grid>
        <Grid xs={4}>
            <AddressListCard className="bg-blue-400"/>
        </Grid>
      </Grid>
    </>
  );
}
