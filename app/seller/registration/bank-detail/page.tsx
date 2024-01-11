import BackDetails from '@/components/seller/registration/bank-detail/page'
import { Metadata } from 'next'
import React from 'react'
export const metadata: Metadata = {
  title: 'Bank Ditails page',
  description: 'This is User Order Page',
}
export default function page() {
  return (
    <div>
      <BackDetails/>
    </div>
  )
}
