'use client'
import dynamic from 'next/dynamic';
import { DynamicFabButton } from '../../../Shared/fabButton/page';
import { manageInventory, useIsMobile } from '../../../../core/constant';
import { PlusIcon } from '../../../Shared/MUI-icons/page';
import ManageProductCardWeb from '@/components/Shared/manageProductCardWeb/page';
import Layouts from '@/components/Pages/seller/Layouts'
import WebSubHeader from '@/components/Shared/webSubHeader/page';

const ManageProductCard = dynamic(() => import("../../../Shared/manageProductCard/page"), { ssr: false });
const TabsButton = dynamic(() => import("../../../Shared/tabs/page"), { ssr: false });
const SubHeader = dynamic(() => import("../../../Shared/subheader/page"), { ssr: false });

const products = [
  {
    brand: "Krockers",
    description: "Black Mat With Boosted Sound. Black Mat With Boosted......",
    styleNo:'S1234345',
    price: 350,
    discountedPrice: 500,
    discountPercentage: 60,
    views: 500,
    sold: 14,
    returnRate: 8,
    rating: 5,
    commission: 10,
    Category:'Shirt'
  },
  {
    brand: "Another Brand",
    styleNo:'S1234345',
    description: "Another product description...",
    price: 250,
    discountedPrice: 400,
    discountPercentage: 40,
    views: 300,
    sold: 20,
    returnRate: 5,
    rating: 4,
    commission: 12,
    Category:'T-Shirt'
  },
];

export const ManageInventory = () => {
  const isMobile=useIsMobile();
  const goToAddProduct = ()=>{}
  return (
    <div>
    <div>
      <SubHeader title={manageInventory} />
      { products.map((product, index) => (
        <ManageProductCardWeb key={index} {...product} />
      ))}
    </div>
    
       <div>
        <DynamicFabButton
          iconName={<PlusIcon />}
          color="msSecondaryBgColor"
          className="fabStyle"
          onClick={goToAddProduct} />
      </div>
      </div>
  );
}

export default ManageInventory;