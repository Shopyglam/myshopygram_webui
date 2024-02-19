import BackDetails from '@/components/Pages/seller/registration/bank-detail/page'
import { siteMetadata } from '@/data/siteMetadata';
import { Metadata } from 'next'
import React from 'react'

const pageTitle = 'Bank Details';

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
      <BackDetails/>
    </div>
  )
}
