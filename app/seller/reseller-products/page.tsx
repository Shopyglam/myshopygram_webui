import ResellerProduct from '@/components/Pages/seller/reseller-products/page'
import { siteMetadata } from '@/data/siteMetadata';
import { Metadata } from 'next'
import React from 'react'
  
const pageTitle = 'Reseller Products page';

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
        <ResellerProduct/>
    </div>
  )
}
