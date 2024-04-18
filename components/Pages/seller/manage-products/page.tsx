'use client'
import dynamic from 'next/dynamic';
import styles from './style.module.css'
import { DynamicFabButton } from '../../../Shared/fabButton/page';
import { manageProduct } from '../../../../core/constant';
import { PlusIcon } from '../../../Shared/MUI-icons/page';
import ManageProductCardWeb from '../../../Shared/manageProductCardWeb/page';
import { useIsMobile } from '../../../../core/constant';
import Layouts from '@/components/Pages/seller/Layouts'
import WebSubHeader from '@/components/Shared/webSubHeader/page';

const ManageProductCard = dynamic(() => import("../../../Shared/manageProductCard/page"), { ssr: false });
const TabsButton = dynamic(() => import("../../../Shared/tabs/page"), { ssr: false });
const SubHeader = dynamic(() => import("../../../Shared/subheader/page"), { ssr: false });

export const ManageProducts = () => {
  const isMobile = useIsMobile();
  const goToAddProduct = () => { }
  return (
    <Layouts>
      <div>
        <div>
        {!isMobile ? <WebSubHeader title={manageProduct} /> : <SubHeader title={manageProduct}/>}
          {!isMobile ? <ManageProductCardWeb /> : <TabsButton labels={['Active', 'Inactive', 'Promoted']} data={[<ManageProductCard />]} />}
        </div>
        <div>
          {/* <DynamicFabButton
            iconName={<PlusIcon />}
            color="msSecondaryBgColor"
            className="fabStyle"
            onClick={goToAddProduct} /> */}
        </div>
      </div>
    </Layouts>
  );
}

export default ManageProducts;
