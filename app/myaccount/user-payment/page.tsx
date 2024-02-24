import { genPageMetadata } from '@/app/seo';
import UserPayment from '@/components/Pages/myaccount/user-payment/page'
import { siteMetadata } from '@/data/siteMetadata';
import { Metadata } from 'next'
import React from 'react'

const pageTitle = 'User payment';

export const metadata: Metadata = genPageMetadata({
  title: pageTitle,
  description: 'page description',
})

export default function page() {
  return (
    <div>
        <UserPayment/>
    </div>
  )
}
