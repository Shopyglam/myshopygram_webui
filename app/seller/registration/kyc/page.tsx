import { genPageMetadata } from '@/app/seo';
import KYC from '@/components/Pages/seller/registration/kyc/page'
import { siteMetadata } from '@/data/siteMetadata';
import { Metadata } from 'next'
import React from 'react'

const pageTitle = 'Kyc';

export const metadata: Metadata = genPageMetadata({
  title: pageTitle,
  description: 'page description',
})

export default function page() {
  return (
    <div>
      <KYC/>
    </div>
  )
}
