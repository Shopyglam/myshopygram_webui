import PickAddressList from '@/components/Pages/seller/werehouse/list/page'
import { Metadata } from 'next'
import React from 'react'
export const metadata: Metadata = {
  title: 'List',
  description: 'Description',
}
export default function page() {
  return (
    <div>
      <PickAddressList/>
    </div>
  )
}
