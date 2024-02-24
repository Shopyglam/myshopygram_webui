import { genPageMetadata } from '@/app/seo';
import PostImage from '@/components/Pages/post/images/page';
import { siteMetadata } from '@/data/siteMetadata';
import { Metadata } from 'next';
import React from 'react'

  
const pageTitle = 'Post images';

export const metadata: Metadata = genPageMetadata({
  title: pageTitle,
  description: 'page description',
})

export default function page() {
  return (
    <div>
      <PostImage/>
      {/* <UploadPost/> */}
    </div>
  )
}
