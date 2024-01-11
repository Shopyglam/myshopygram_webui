import ConversionPage from '@/components/seller/dispute/conversion/page'
import { Metadata } from 'next'
import React from 'react'
export const metadata: Metadata = {
  title: 'Conversion page',
  description: 'This is User Order Page',
}
export default function page() {
  return (
    <div>
      <ConversionPage/>
    </div>
  )
}
