import Support from '@/components/myaccount/setting/support/page'
import { Metadata } from 'next'
import React from 'react'

export const metadata: Metadata = {
  title: 'Support page',
  description: 'This is support Page',
}

function page() {
  return (
    <div>
      <Support/>
    </div>
  )
}

export default page