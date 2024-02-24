import { genPageMetadata } from '@/app/seo';
import FilterPage from '@/components/Pages/seller/shop/filter/page'
import { Metadata } from 'next'
import React from 'react'

const pageTitle = 'Apply Filter';

export const metadata: Metadata = genPageMetadata({
  title: pageTitle,
  description: 'page description',
})

export default function page() {
  return (
    <div>
      <FilterPage/>
    </div>
  )
}
