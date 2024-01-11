import ResellerProduct from '@/components/seller/reseller-products/page'
import { Metadata } from 'next'
import React from 'react'
export const metadata: Metadata = {
    title: 'Reseller Products page',
    description: 'This is User Order Page',
  }
export default function page() {
  return (
    <div>
        <ResellerProduct/>
    </div>
  )
}
