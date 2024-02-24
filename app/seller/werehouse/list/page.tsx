import { genPageMetadata } from '@/app/seo'
import PickAddressList from '@/components/Pages/seller/werehouse/list/page'
import { Metadata } from 'next'
import React from 'react'

const pageTitle = "Address List";
export const metadata: Metadata = genPageMetadata({
  title: pageTitle,
  description: 'page description',
})


export default function page() {
  return (
    <div>
      <PickAddressList/>
    </div>
  )
}
