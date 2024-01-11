import UserPayment from '@/components/myaccount/user-payment/page'
import { Metadata } from 'next'
import React from 'react'
export const metadata: Metadata = {
    title: 'User Payment page',
    description: 'This is User Order Page',
}
export default function page() {
  return (
    <div>
        <UserPayment/>
    </div>
  )
}
