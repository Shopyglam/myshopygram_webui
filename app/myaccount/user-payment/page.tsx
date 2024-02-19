import UserPayment from '@/components/Pages/myaccount/user-payment/page'
import { siteMetadata } from '@/data/siteMetadata';
import { Metadata } from 'next'
import React from 'react'

const pageTitle = 'User payment';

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
        <UserPayment/>
    </div>
  )
}
