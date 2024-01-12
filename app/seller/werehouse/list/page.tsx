import PickAddressList from '@/components/seller/werehouse/list/page'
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
