import { genPageMetadata } from '@/app/seo';
import OrderDetails from '@/components/Pages/myaccount/user-order/order-detail/page'
import { siteMetadata } from '@/data/siteMetadata';
import { Metadata } from 'next'
import React from 'react'

const pageTitle = 'Order Details';

export const metadata: Metadata = genPageMetadata({
  title: pageTitle,
  description: 'page description',
})

export default function page() {
  return (
    <div>
        <OrderDetails/>
    </div>
  )
}
