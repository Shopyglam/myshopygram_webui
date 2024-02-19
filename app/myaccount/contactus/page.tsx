import Contactus from '@/components/Pages/myaccount/contactus/page'
import { siteMetadata } from '@/data/siteMetadata';
import { Metadata } from 'next'
import React from 'react'

const pageTitle = 'Contact-us';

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
      <Contactus/>
    </div>
  )
}

export default page