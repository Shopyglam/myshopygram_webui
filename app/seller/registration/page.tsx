import SellerRegistration from '@/components/seller/registration/page'
import { Metadata } from 'next'
import React from 'react'
export const metadata: Metadata = {
  title: 'Registration page',
  description: 'This is User Order Page',
}
export default function page() {
  return (
    <div>
      <SellerRegistration/>
    </div>
  )
}