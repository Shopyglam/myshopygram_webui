
import MyAccount from '@/components/Pages/myaccount/page';
import { siteMetadata } from '@/data/siteMetadata';
import { Metadata } from 'next';
import React from 'react'
import { genPageMetadata } from '../seo';

const pageTitle = 'My Account';

export const metadata: Metadata = genPageMetadata({
  title: pageTitle,
  description: 'Your page description',
})

export default function page() {
  return (
    <div>
        <MyAccount/>
    </div>
  )
}