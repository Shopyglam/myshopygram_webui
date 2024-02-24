import { genPageMetadata } from '@/app/seo';
import Support from '@/components/Pages/myaccount/setting/support/page'
import { siteMetadata } from '@/data/siteMetadata';
import { Metadata } from 'next'
import React from 'react'

const pageTitle = 'Support';

export const metadata: Metadata = genPageMetadata({
  title: pageTitle,
  description: 'page description',
})

function page() {
  return (
    <div>
      <Support/>
    </div>
  )
}

export default page