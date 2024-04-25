import { genPageMetadata } from '@/app/seo';
import ManageInventory from '@/components/Pages/seller/manage-inventory/page'
import { siteMetadata } from '@/data/siteMetadata';
import { Metadata } from 'next'
import React from 'react'

const pageTitle = 'Manage Inventory';

export const metadata: Metadata = genPageMetadata({
  title: pageTitle,
  description: 'page description',
})

export default function page() {
  return (
    <div>
      <ManageInventory/>
    </div>
  )
}
