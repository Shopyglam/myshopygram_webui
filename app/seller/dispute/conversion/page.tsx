import { genPageMetadata } from '@/app/seo';
import ConversionPage from '@/components/Pages/seller/dispute/conversion/page'
import { siteMetadata } from '@/data/siteMetadata';
import { Metadata } from 'next'
import React from 'react'

const pageTitle = 'Conversion Page';

export const metadata: Metadata = genPageMetadata({
  title: pageTitle,
  description: 'page description',
})
export default function page() {
  return (
    <div>
      <ConversionPage/>
    </div>
  )
}
