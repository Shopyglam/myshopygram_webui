import { genPageMetadata } from '@/app/seo';
import ShopPage from '@/components/Pages/seller/shop/page'
import { siteMetadata } from '@/data/siteMetadata';
import { Metadata } from 'next'
import React from 'react'
  
const pageTitle = 'Shop Page';

export const metadata: Metadata = genPageMetadata({
  title: pageTitle,
  description: 'page description',
})

export default function page() {
  return (
    <div>
      <ShopPage/>
    </div>
  )
}
