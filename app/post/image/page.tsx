import PostImage from '@/components/post/images/page'
import UploadPost from '@/components/post/upload-post/page';
import { siteMetadata } from '@/data/siteMetadata';
import { Metadata } from 'next';
import React from 'react'

  
const pageTitle = 'Post images';

export const metadata: Metadata = {
    metadataBase: new URL(siteMetadata.siteUrl),
    title: {
      default: `${pageTitle}` ,
      template: `%s | ${siteMetadata.title}`,
    },
}

export default function page() {
  return (
    <div>
      <PostImage/>
      {/* <UploadPost/> */}
    </div>
  )
}
