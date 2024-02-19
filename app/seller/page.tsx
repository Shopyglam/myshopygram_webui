import Dashboardseller from '@/components/Pages/seller/page'
import { siteMetadata } from '@/data/siteMetadata';
import { Metadata } from 'next'
import React from 'react'
  
const pageTitle = 'Seller Dashboard';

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
      <Dashboardseller/>
    </div>
  )
}