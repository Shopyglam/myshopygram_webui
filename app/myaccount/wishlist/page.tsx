import Wishlist from '@/components/myaccount/wishlist/page'
import { Metadata } from 'next'
import React from 'react'

export const metadata: Metadata = {
  title: 'Wishlist page',
  description: 'This is User Order Page',
}
export default function page() {
  return (
    <div>
      <Wishlist/>
    </div>
  )
}
