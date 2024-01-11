import ManageProducts from '@/components/seller/manage-inventory/page'
import { Metadata } from 'next'
import React from 'react'
export const metadata: Metadata = {
  title: 'Manage Inventory page',
  description: 'This is User Order Page',
}
export default function page() {
  return (
    <div>
      <ManageProducts />
    </div>
  )
}
