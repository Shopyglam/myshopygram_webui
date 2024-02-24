import { genPageMetadata } from '@/app/seo';
import UploadPost from '@/components/Pages/post/upload-post/page';
import { siteMetadata } from '@/data/siteMetadata';
import { Metadata } from 'next';
import React from 'react'

  
const pageTitle = 'Post upload';

export const metadata: Metadata = genPageMetadata({
  title: pageTitle,
  description: 'page description',
})

export default function UploadPosts() {
  return (
    <div>
      <UploadPost/>
    </div>
  )
}