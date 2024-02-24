import { genPageMetadata } from '@/app/seo';
import { ManageProducts } from '@/components/Pages/seller/dispute/page'
import { siteMetadata } from '@/data/siteMetadata';
import { Metadata } from 'next'
import React from 'react'
const pageTitle = 'Dispute Page';

export const metadata: Metadata = genPageMetadata({
  title: pageTitle,
  description: 'page description',
})
export default function page() {
  return (
    <div>
      <ManageProducts/>
    </div>
  )
}

