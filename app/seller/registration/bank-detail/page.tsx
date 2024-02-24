import { genPageMetadata } from '@/app/seo';
import BackDetails from '@/components/Pages/seller/registration/bank-detail/page'
import { siteMetadata } from '@/data/siteMetadata';
import { Metadata } from 'next'
import React from 'react'

const pageTitle = 'Bank Details';

export const metadata: Metadata = genPageMetadata({
  title: pageTitle,
  description: 'page description',
})

export default function page() {
  return (
    <div>
      <BackDetails/>
    </div>
  )
}
