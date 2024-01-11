import Dashboardseller from '@/components/seller/page'
import { Metadata } from 'next'
import React from 'react'
export const metadata: Metadata = {
  title: 'SellerDashboard page',
  description: 'This is User Order Page',
}
export default function page() {
  return (
    <div>
      <Dashboardseller/>
    </div>
  )
}