'use client'
import React from "react";
import SubHeader from "../../../Shared/subheader/page";
import Searchs from "../../../Shared/search/page";
import cardStyle from './style.module.css'
import { ResellerCard } from "../../../Shared/reseller-card/page";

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
