import { genPageMetadata } from '@/app/seo';
import ProductDetail from '@/components/Pages/seller/product-details/page'
import { siteMetadata } from '@/data/siteMetadata';
import { Metadata } from 'next'
import React from 'react'

const pageTitle = 'Product Detail';

export const metadata: Metadata = genPageMetadata({
  title: pageTitle,
  description: 'page description',
})
export default function page() {
  return (
    <div>
        <ProductDetail/>
    </div>
  )
}