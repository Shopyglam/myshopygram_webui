import AddressList from '@/components/myaccount/address/list/page'
import { Metadata } from 'next'
import React from 'react'


export const metadata: Metadata = {
  title: 'Address list ',
  description: 'This address page',
}

function page() {
  return (
    <div>
      <AddressList/>
    </div>
  )
}

export default page