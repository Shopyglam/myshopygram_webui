import ManageOrders from '@/components/seller/manage-orders/page'
import { Metadata } from 'next'
import React from 'react'
export const metadata: Metadata = {
  title: 'Manage Orders page',
  description: 'This is User Order Page',
}
export default function page() {
  return (
    <div>
      <ManageOrders/>
    </div>
  )
}