import SellerPayment from '@/components/seller/payment/page'
import { Metadata } from 'next'
import React from 'react'
export const metadata: Metadata = {
    title: 'Payment page',
    description: 'This is User Order Page',
  }
export default function page() {
  return (
    <div>
        <SellerPayment/>
    </div>
  )
}
