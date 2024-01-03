import dynamic from 'next/dynamic';
import styles from './style.module.css'
import { DynamicFabButton } from '../../../components/fabButton/page';
import { manageInventory } from '../../../core/constant';
import {PlusIcon} from '../../../components/MUI-icons/page';

const ManageProductCard = dynamic(() => import("../../../components/manageProductCard/page"), { ssr: false });
const TabsButton = dynamic(() => import("../../../components/tabs/page"), { ssr: false });
const SubHeader = dynamic(() => import("../../../components/subheader/page"), { ssr: false });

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
