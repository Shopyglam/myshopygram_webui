import { genPageMetadata } from '@/app/seo';
import ResellerProduct from '@/components/Pages/seller/reseller-products/page'
import { siteMetadata } from '@/data/siteMetadata';
import { Metadata } from 'next'
import React from 'react'
  
const pageTitle = 'Reseller Products page';

export const metadata: Metadata = genPageMetadata({
  title: pageTitle,
  description: 'page description',
})
export default function page() {
  return (
    <div>
        <ResellerProduct/>
    </div>
  )
}
