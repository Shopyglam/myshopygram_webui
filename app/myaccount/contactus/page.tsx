import { genPageMetadata } from '@/app/seo';
import Contactus from '@/components/Pages/myaccount/contactus/page'
import { siteMetadata } from '@/data/siteMetadata';
import { Metadata } from 'next'
import React from 'react'

const pageTitle = 'Contact-us';

export const metadata: Metadata = genPageMetadata({
  title: pageTitle,
  description: 'page description',
})

function page() {
  return (
    <div>
      <Contactus/>
    </div>
  )
}

export default page