import ResponsiveAppBar from '@/components/introduction/page'
import { Metadata } from 'next'
import React from 'react'

export const metadata: Metadata = {
  title: 'Introduction Page',
  description: 'Description',
}

export default function page() {
  return (
    <div>
        <ResponsiveAppBar/>
    </div>
  )
}
