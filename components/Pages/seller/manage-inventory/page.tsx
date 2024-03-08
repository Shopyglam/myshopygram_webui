'use client'
import dynamic from 'next/dynamic';
import { DynamicFabButton } from '../../../Shared/fabButton/page';
import { manageInventory, useIsMobile } from '../../../../core/constant';
import {PlusIcon} from '../../../Shared/MUI-icons/page';
import ManageProductCardWeb from '@/components/Shared/manageProductCardWeb/page';

const ManageProductCard = dynamic(() => import("../../../Shared/manageProductCard/page"), { ssr: false });
const TabsButton = dynamic(() => import("../../../Shared/tabs/page"), { ssr: false });
const SubHeader = dynamic(() => import("../../../Shared/subheader/page"), { ssr: false });

export const ManageProducts = () => {
  const isMobile=useIsMobile();
  const goToAddProduct = ()=>{}
  return (
    <div>
    <div>
      <SubHeader title={manageInventory} />
      {!isMobile ? <ManageProductCardWeb/> : <TabsButton labels={['Active', 'Inactive', 'Promoted']} data={[ <ManageProductCard/>]} />}
    </div>
    
       <div>
        <DynamicFabButton
          iconName={<PlusIcon/>}
          color="msSecondaryBgColor"
          className="fabStyle"
          onClick={goToAddProduct} />
      </div>
    </div>
  );
}

export default ManageProducts;