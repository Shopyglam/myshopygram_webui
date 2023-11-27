import React from 'react';
import SubHeader from '../../../component/subheader';
import { ResellerCard } from '../../../component/reseller-card';
import cardStyle from '../../myaccount/wishlist/style.module.css'

const SellerPayment = () => {
    return (
        <>
            <SubHeader title='My Reseller Products' />
            <div className={cardStyle.cardContainer}>
                <ResellerCard />
            </div>
        </>
    );
};

export default SellerPayment;