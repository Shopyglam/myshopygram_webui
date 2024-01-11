import AffiliatedProduct from '@/components/seller/affilliated-product/page'
import { Metadata } from 'next'
import React from 'react'
export const metadata: Metadata = {
    title: 'Affilliated Product page',
    description: 'This is User Order Page',
}
export default function page() {
  return (
    <div>
        <AffiliatedProduct/>
    </div>
  )
}
