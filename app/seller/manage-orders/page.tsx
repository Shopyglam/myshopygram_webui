import { genPageMetadata } from '@/app/seo';
import ManageOrders from '@/components/Pages/seller/manage-orders/page'
import { siteMetadata } from '@/data/siteMetadata';
import { Metadata } from 'next'
import React from 'react'

const pageTitle = 'Manage order';

export const metadata: Metadata = genPageMetadata({
  title: pageTitle,
  description: 'page description',
})

export default function page() {
  return (
    <div>
      <ManageOrders/>
    </div>
  )
}