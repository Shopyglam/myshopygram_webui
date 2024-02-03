import React from "react";
import SubHeader from "../../../components/subheader/page";
import PaymentCard from "../../../components/payment-card/page";
import { Grid } from "@mui/material";
import { AddressListCard } from "../../../components/address-list-card/page";
import DeliveryAddress from "../../../components/delivery-address/page";
import OrderDetailsCard from "../../../components/order-details-card/page";
import { Metadata } from "next";
import { siteMetadata } from "@/data/siteMetadata";
import gpayIcon from "../../../public/icons/gpay 1.svg"
import debitCardIcon from "../../../public/icons/credit-card.svg"
import cashIcon from "../../../public/icons/banknotes 1.svg"
import Filter from "@/components/shop-filter/page";

  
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
      <SubHeader title={pageTitle} />
          <PaymentCard text="Google Pay" icon={gpayIcon.src}/>
          <PaymentCard text="Credit / Debit Card" icon={debitCardIcon.src}/>
          {/* <PaymentCard text="UPI" icon=""/>
          <PaymentCard text="Net Banking" icon=""/>
          <PaymentCard text="Wallet" icon=""/> */}
          <PaymentCard text="Cash on Delivery" className="w-full" icon={cashIcon.src}/>
          <Filter/>
      
    </>
  );
}
