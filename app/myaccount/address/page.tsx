import Address from '@/components/myaccount/address/page'
import { Metadata } from 'next'
import React from 'react'
export const metadata: Metadata = {
  title: 'Address Page ',
  description: 'This address page',
}
function page() {
  return (
    <div>
      <Address/>
    </div>
  )
}

export default page