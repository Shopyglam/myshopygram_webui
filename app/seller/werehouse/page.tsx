import PickAddress from '@/components/seller/werehouse/page'
import { Metadata } from 'next'
import React from 'react'
export const metadata: Metadata = {
  title: 'Werehouse',
  description: 'Description',
}
export default function page() {
  return (
    <div>
      <PickAddress/>
    </div>
  )
}
