import ProductDetail from '@/components/seller/product-details/page'
import { Metadata } from 'next'
import React from 'react'
export const metadata: Metadata = {
    title: 'Product Details page',
    description: 'This is User Order Page',
  }
export default function page() {
  return (
    <div>
        <ProductDetail/>
    </div>
  )
}
