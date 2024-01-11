
import MyAccount from '@/components/myaccount/page';
import { Metadata } from 'next';
import React from 'react'

export const metadata: Metadata = {
    title: 'MyAccount page',
    description: 'This is User Order Page',
}
export default function page() {
  return (
    <div>
        <MyAccount/>
    </div>
  )
}