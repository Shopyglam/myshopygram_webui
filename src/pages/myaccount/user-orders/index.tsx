import React from 'react';
import SubHeader from '../../../component/subheader';
import { UserOrder } from '../../../component/userorder';
import { accountOrder } from '../../../data/pageTitles';

const UserOrders = () => {
    return (
        <>
            <SubHeader title={accountOrder} />
            <div className='my-2.5'>
                <UserOrder
                 orderImg='https://media.licdn.com/dms/image/C4E22AQFBfMerYMdVng/feedshare-shrink_800/0/1647875170707?e=1701907200&v=beta&t=fHwUIxkcm0m41T4gF0DvXRLc-L7G90ayEvySOlos-xY' 
                 name='Shopygram'
                 date='JAN 15 2025'
                 description='Rayon Printed Three Quarter Sleeves'
                 size='XL'
                 quantity='100'
                 orderStatus='Ordered'
                />
            </div>
        </>
    )
}
export default UserOrders;