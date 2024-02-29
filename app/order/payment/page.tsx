import React from "react";
import SubHeader from "../../../components/Shared/subheader/page";
import PaymentCard from "../../../components/Shared/payment-card/page";
import { Grid } from "@mui/material";
import { AddressListCard } from "../../../components/Shared/address-list-card/page";
import OrderDetailsCard from "../../../components/Shared/order-details-card/page";
import { Metadata } from "next";
import { siteMetadata } from "@/data/siteMetadata";
import gpayIcon from "../../../public/icons/gpay 1.svg"
import debitCardIcon from "../../../public/icons/credit-card.svg"
import cashIcon from "../../../public/icons/banknotes 1.svg"
import Filter from "@/components/Shared/shop-filter/page";
import { genPageMetadata } from "@/app/seo";

  
const pageTitle = 'Payment';

export const metadata: Metadata = genPageMetadata({
  title: pageTitle,
  description: 'page description',
})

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
