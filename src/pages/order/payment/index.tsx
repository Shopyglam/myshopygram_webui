import React from "react";
import SubHeader from "../../../component/subheader";
import PaymentCard from "../../../component/payment-card";
import { Grid } from "@mui/material";
import { AddressListCard } from "../../../component/address-list-card";
import DeliveryAddress from "../../../component/delivery-address";
import OrderDetailsCard from "../../../component/order-details-card";

export default function PaymentType() {
  return (
    <>
      <SubHeader title="Payment Type" />
      <Grid className="inline-flex w-full" >
        <Grid xs={7} padding={'0px'}>
          <PaymentCard text="Credit / Debit Card" />
          <PaymentCard text="UPI" />
          <PaymentCard text="Net Banking" />
          <PaymentCard text="Wallet" />
          <PaymentCard text="Cash on Delivery" className="w-full"/>
        </Grid>
        <Grid xs={5} className="float-right ml-32"  style={{marginRight:'-200px'}}>
          <DeliveryAddress/>
          <OrderDetailsCard/>
        </Grid>
      </Grid>
    </>
  );
}
