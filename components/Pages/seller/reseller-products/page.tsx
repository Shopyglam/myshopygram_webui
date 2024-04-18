"use client";
import React from "react";
import SubHeader from "../../../Shared/subheader/page";
import { ResellerCard } from "../../../Shared/reseller-card/page";
import cardStyle from "../../../../app/myaccount/wishlist/style.module.css";
import { DynamicFabButton } from "../../../Shared/fabButton/page";
import SearchIcon from "@mui/icons-material/Search";
import { AFFILIATED_PRODUCT } from "../../../../core/routes";
import { useRouter } from "next/navigation";
import { resellerProducts, useIsMobile } from "../../../../core/constant";
import { PlusIcon } from "../../../Shared/MUI-icons/page";
import ProductCrad from "@/components/Shared/productCard/page";
import OrderDetail from "../order-detail/page";
import Layouts from '@/components/Pages/seller/Layouts'
import WebSubHeader from "@/components/Shared/webSubHeader/page";

const products = [
  {
    brand: "Krockers",
    description: "Black Mat With Boosted Sound. Black Mat With Boosted......",
    price: 350,
    discountedPrice: 500,
    discountPercentage: 60,
    views: 500,
    sold: 14,
    returnRate: 8,
    rating: 5,
    commission: 10,
  },
  {
    brand: "Another Brand",
    description: "Another product description...",
    price: 250,
    discountedPrice: 400,
    discountPercentage: 40,
    views: 300,
    sold: 20,
    returnRate: 5,
    rating: 4,
    commission: 12,
  },
];

const ResellerProduct = () => {
  const router = useRouter();
  const isMobile = useIsMobile();

  const goToAffiliatedProduct = () => {
    router.push(AFFILIATED_PRODUCT);
  };

  return (
    <Layouts>
      <div className="items-center">
        {!isMobile ? <WebSubHeader title={resellerProducts} /> : <SubHeader title={resellerProducts} />}
        {/* <span onClick={goToAffiliatedProduct}>
                    <SearchIcon className='cursor-pointer'/>
                </span> */}
      </div>
      <div>
        {products.map((product, index) => (
          <ProductCrad key={index} {...product} />
        ))}
      </div>

      {/* <div className={cardStyle.cardContainer}>
                <ResellerCard 
                  isProductHandle='Remove from my Shop'
                  postButton='Post'
                />
            </div> */}
      {/* <div>
                <DynamicFabButton
                    iconName={<PlusIcon/>}
                    color="msSecondaryBgColor"
                    className="fabStyle"
                    onClick={goToAffiliatedProduct} />
            </div> */}
    </Layouts>
  );
};

export default ResellerProduct;
