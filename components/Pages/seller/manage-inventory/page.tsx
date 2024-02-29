'use client'
import dynamic from 'next/dynamic';
import { DynamicFabButton } from '../../../Shared/fabButton/page';
import { manageInventory } from '../../../../core/constant';
import {PlusIcon} from '../../../Shared/MUI-icons/page';

const ManageProductCard = dynamic(() => import("../../../Shared/manageProductCard/page"), { ssr: false });
const TabsButton = dynamic(() => import("../../../Shared/tabs/page"), { ssr: false });
const SubHeader = dynamic(() => import("../../../Shared/subheader/page"), { ssr: false });

export const ManageProducts = () => {
  const goToAddProduct = ()=>{}
  return (
    <div>
    <div>
      <SubHeader title={manageInventory} />
      <TabsButton labels={['Active', 'Inactive', 'Promoted']} data={[<ManageProductCard editOrUpdate='Update' />]} />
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