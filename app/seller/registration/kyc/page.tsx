import KYC from '@/components/seller/registration/kyc/page'
import { Metadata } from 'next'
import React from 'react'
export const metadata: Metadata = {
  title: 'KYC page',
  description: 'This is User Order Page',
}
export default function page() {
  return (
    <div>
      <KYC/>
    </div>
  )
}
