import { genPageMetadata } from '@/app/seo';
import AddressList from '@/components/Pages/myaccount/address/list/page'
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
      <AddressList/>
    </div>
  )
}

export default page