import UserOrders from '@/components/myaccount/user-order/page'
import { Metadata } from 'next'
import React from 'react'

export const metadata: Metadata = {
    title: 'User Order page',
    description: 'This is User Order Page',
}

function page() {
    return (
        <div>
            <UserOrders />
        </div>
    )
}

export default page