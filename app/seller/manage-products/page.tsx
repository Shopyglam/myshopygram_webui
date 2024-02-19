import { ManageProducts } from '@/components/Pages/seller/manage-products/page'
import { siteMetadata } from '@/data/siteMetadata';
import { Metadata } from 'next'
import React from 'react'

const pageTitle = 'Manage PRoducts';

export const metadata: Metadata = {
    metadataBase: new URL(siteMetadata.siteUrl),
    title: {
      default: `${pageTitle}` ,
      template: `%s | ${siteMetadata.title}`,
    },
}
export default function page() {
  return (
    <div><ManageProducts/>
    </div>
  )
}
