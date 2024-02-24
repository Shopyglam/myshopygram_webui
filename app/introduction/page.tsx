import ResponsiveAppBar from '@/components/Pages/introduction/page'
import { siteMetadata } from '@/data/siteMetadata';
import { Metadata } from 'next';
import React from 'react'
import { genPageMetadata } from '../seo';

const pageTitle = 'Introduction';

export const metadata: Metadata = genPageMetadata({
  title: pageTitle,
  description: 'page description',
})

export default function page() {
  return (
    <div>
        <ResponsiveAppBar/>
    </div>
  )
}
