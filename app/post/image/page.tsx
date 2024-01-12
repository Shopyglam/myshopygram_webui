import PostImage from '@/components/post/images/page'
import { Metadata } from 'next'
import React from 'react'
export const metadata: Metadata = {
  title: 'Images',
  description: 'Description',
}
export default function page() {
  return (
    <div>
      <PostImage/>
    </div>
  )
}
