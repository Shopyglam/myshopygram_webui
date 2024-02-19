import AffiliatedProduct from '@/components/Pages/seller/affilliated-product/page'
import { siteMetadata } from '@/data/siteMetadata';
import { Metadata } from 'next'
import React from 'react'

const pageTitle = 'Affiliated';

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
        <AffiliatedProduct/>
    </div>
  )
}
