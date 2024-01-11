import Contactus from '@/components/myaccount/contactus/page'
import { Metadata } from 'next'
import React from 'react'

export const metadata: Metadata = {
  title: 'Contact us Page',
  description: 'This address page',
}

function page() {
  return (
    <div>
      <Contactus/>
    </div>
  )
}

export default page