import React from "react";
import SubHeader from "../../../components/subheader/page";
import PaymentCard from "../../../components/payment-card/page";
import { Grid } from "@mui/material";
import { AddressListCard } from "../../../components/address-list-card/page";
import DeliveryAddress from "../../../components/delivery-address/page";
import OrderDetailsCard from "../../../components/order-details-card/page";
import { Metadata } from "next";
import { siteMetadata } from "@/data/siteMetadata";

  
const pageTitle = 'Payment';

export const metadata: Metadata = {
    metadataBase: new URL(siteMetadata.siteUrl),
    title: {
      default: `${pageTitle}` ,
      template: `%s | ${siteMetadata.title}`,
    },
}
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
        <Grid xs={5} className="float-right ml-32">
          <DeliveryAddress/>
          <OrderDetailsCard/>
        </Grid>
      </Grid>
    </>
  );
}
