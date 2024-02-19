import ShopCreated from '@/components/Pages/seller/registration/shop-created/page'
import { siteMetadata } from '@/data/siteMetadata';
import { Metadata } from 'next'
import React from 'react'

const pageTitle = 'Shop Created';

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
      <ShopCreated/>
    </div>
  )
}