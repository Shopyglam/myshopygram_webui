import { genPageMetadata } from '@/app/seo';
import Wishlist from '@/components/Pages/myaccount/wishlist/page'
import { siteMetadata } from '@/data/siteMetadata';
import { Metadata } from 'next'
import React from 'react'

const pageTitle = 'Wishlist';

export const metadata: Metadata = genPageMetadata({
  title: pageTitle,
  description: 'page description',
})

export default function page() {
  return (
    <div>
      <Wishlist/>
    </div>
  )
}
