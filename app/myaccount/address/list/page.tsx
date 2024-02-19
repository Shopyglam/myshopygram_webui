import AddressList from '@/components/Pages/myaccount/address/list/page'
import { siteMetadata } from '@/data/siteMetadata';
import { Metadata } from 'next'
import React from 'react'

const pageTitle = 'Address page';

export const metadata: Metadata = {
    metadataBase: new URL(siteMetadata.siteUrl),
    title: {
      default: `${pageTitle}` ,
      template: `%s | ${siteMetadata.title}`,
    },
}

function page() {
  return (
    <div>
      <AddressList/>
    </div>
  )
}

export default page