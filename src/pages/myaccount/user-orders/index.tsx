import React from 'react';
import SubHeader from '../../../component/subheader';
import { accountOrder } from '../../../core/constant';
import { UserOrderCard } from '../../../component/user-order-card';
import { useRouter } from 'next/navigation';
import { USER_ORDER_DETAILS } from '../../../core/routes';

const UserOrders = () => {
    const router = useRouter();
    const goToProductDetail = () => {
        router.push(USER_ORDER_DETAILS);

    };

    const onTrackOrderClick = () => {
        console.log("Track Order clicked!");
    }
    return (
        <>
            <SubHeader title={accountOrder} />

            <div className='my-2.5'>
                <UserOrderCard
                    orderStatus={1}
                    orderImg='https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/27_16958196854973_shopygram_image.jpg'
                    date='JAN 15 2025'
                    brandName='Shopygram'
                    description='Rayon Printed Three Quarter Sleeves'
                    size='XL'
                    quantity='100'
                    MRP='1000'
                    sellingPrice='500'
                    discount='50'
                    saveValue='500'
                    soldName='My Shpygram'
                    deliveryDate='01 Jan 2024'
                    onCardClick={goToProductDetail}
                    onTrackOrderClick={onTrackOrderClick}
                />
            </div>
        </>
    )
}
export default UserOrders;