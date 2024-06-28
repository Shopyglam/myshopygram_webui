import { genPageMetadata } from '@/app/seo';
import SellerRegistration from '@/components/Pages/seller/registration/page';
import StepperExample from '@/components/Shared/stepper/page';
import { siteMetadata } from '@/data/siteMetadata';
import { Metadata } from 'next'
import React from 'react'

const pageTitle = 'Registration';

export const metadata: Metadata = genPageMetadata({
  title: pageTitle,
  description: 'page description',
})
export default function page() {
  return (
    <div>
        {/* <StepperExample/> */}
        <SellerRegistration/>
    </div>
  )
}