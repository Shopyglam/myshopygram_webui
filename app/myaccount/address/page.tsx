import { genPageMetadata } from '@/app/seo';
import Address from '@/components/Pages/myaccount/address/page'
import { siteMetadata } from '@/data/siteMetadata';
import { Metadata } from 'next'
import React from 'react'

const pageTitle = 'Address page';

export const metadata: Metadata = genPageMetadata({
  title: pageTitle,
  description: 'page description',
})

function page() {
  return (
    <div>
      <Address/>
    </div>
  )
}

export default page