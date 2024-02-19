import UploadPoss from '@/components/Pages/post/upload-post/page'
import { siteMetadata } from '@/data/siteMetadata';
import { Metadata } from 'next';
import React from 'react'

  
const pageTitle = 'Post upload';

export const metadata: Metadata = {
    metadataBase: new URL(siteMetadata.siteUrl),
    title: {
      default: `${pageTitle}` ,
      template: `%s | ${siteMetadata.title}`,
    },
}

export default function UploadPost() {
  return (
    <div>
      {/* <PostImage/> */}
      <UploadPost/>
    </div>
  )
}