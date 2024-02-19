import Logins from '@/components/Pages/login/page'
import { Metadata } from 'next'
import React from 'react'

export const metadata: Metadata = {
  title: 'Login',
  description: 'Description',
}

export default function page() {
  return (
    <div>
      <Logins/>
    </div>
  )
}
