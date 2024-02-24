import { genPageMetadata } from '@/app/seo';
import UserOrders from '@/components/Pages/myaccount/user-order/page'
import { siteMetadata } from '@/data/siteMetadata';
import { Metadata } from 'next'
import React from 'react'

const pageTitle = 'User order page';

export const metadata: Metadata = genPageMetadata({
    title: pageTitle,
    description: 'page description',
})

function page() {
    return (
        <div>
            <UserOrders />
        </div>
    )
}

export default page