import Logins from '@/components/Pages/login/page'
import { Metadata } from 'next'
import React from 'react'
import { genPageMetadata } from '../seo'

const pageTitle = "log-In";

export const metadata: Metadata = genPageMetadata({
  title: pageTitle,
  description: 'page description',
})

export default function page() {
  return (
    <div>
      <Logins/>
    </div>
  )
}
