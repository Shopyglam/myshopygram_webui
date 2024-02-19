import SellerPayment from '@/components/Pages/seller/payment/page'
import ResellerCommission from '@/components/Pages/seller/reseller-commission/page';
import { siteMetadata } from '@/data/siteMetadata';
import { Metadata } from 'next'
import React from 'react'

const pageTitle = 'Payment';

export const metadata: Metadata = {
    metadataBase: new URL(siteMetadata.siteUrl),
    title: {
      default: `${pageTitle}` ,
      template: `%s | ${siteMetadata.title}`,
    },
}
export default function page() {
  return (
    <div>
        <SellerPayment/>
        <ResellerCommission/>
    </div>
  )
}
