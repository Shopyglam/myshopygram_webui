import ShopCreated from '@/components/seller/registration/shop-created/page'
import { Metadata } from 'next'
import React from 'react'

export const metadata: Metadata = {
  title: 'Shop Created page',
  description: 'This is User Order Page',
}
export default function page() {
  return (
    <div>
      <ShopCreated/>
    </div>
  )
}