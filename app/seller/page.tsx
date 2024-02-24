import Dashboardseller from '@/components/Pages/seller/page'
import { siteMetadata } from '@/data/siteMetadata';
import { Metadata } from 'next'
import React from 'react'
import { genPageMetadata } from '../seo';
  
const pageTitle = 'Seller Dashboard';

export const metadata: Metadata = genPageMetadata({
  title: pageTitle,
  description: 'page description',
})


export default function page() {
  return (
    <div>
      <Dashboardseller/>
    </div>
  )
}