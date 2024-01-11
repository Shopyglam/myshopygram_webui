import OrderDetails from '@/components/myaccount/user-order/order-detail/page'
import { Metadata } from 'next'
import React from 'react'

export const metadata: Metadata = {
    title: 'Order Detail',
    description: 'This is Order Detail Page',
}

export default function page() {
  return (
    <div>
        <OrderDetails/>
    </div>
  )
}
