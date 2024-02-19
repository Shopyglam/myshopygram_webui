import ResponsiveAppBar from '@/components/Pages/introduction/page'
import { siteMetadata } from '@/data/siteMetadata';
import { Metadata } from 'next';
import React from 'react'

const pageTitle = 'Introduction';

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
        <ResponsiveAppBar/>
    </div>
  )
}
