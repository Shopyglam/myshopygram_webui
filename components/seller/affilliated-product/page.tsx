'use client'
import React from "react";
import SubHeader from "../../../components/subheader/page";
import Searchs from "../../../components/search/page";
// import cardStyle from '../../myaccount/wishlist/style.module.css'
import cardStyle from '../../../app/myaccount/wishlist/style.module.css'
import { ResellerCard } from "../../../components/reseller-card/page";

const AffiliatedProduct = () => {
    return (
        <div>
            <div className="flex items-center">
                <div className="p-0">
                    <SubHeader title="" />
                </div>
                <div className="flex-grow">
                    <Searchs className="w-full" />
                </div>
            </div>
            <div className={cardStyle.cardContainer}>
                <ResellerCard 
                isProductHandle='Add to my Shop'
                postButton='Post'
            />
            </div>
        </div>
    );
}

export default AffiliatedProduct;
