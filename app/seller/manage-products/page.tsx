import { genPageMetadata } from '@/app/seo';
import { ManageProducts } from '@/components/Pages/seller/manage-products/page'
import { siteMetadata } from '@/data/siteMetadata';
import { Metadata } from 'next'
import React from 'react'

const pageTitle = 'Manage PRoducts';

export const metadata: Metadata = genPageMetadata({
  title: pageTitle,
  description: 'page description',
})
export default function page() {
  return (
    <div><ManageProducts/>
    </div>
  )
}
