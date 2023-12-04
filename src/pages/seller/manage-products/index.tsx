import dynamic from 'next/dynamic';
import styles from './style.module.css'
import { DynamicFabButton } from '../../../component/fabButton';
import {PlusIcon} from '../../../public/icons/uiMaterialIcons';
import { manageProduct } from '../../../data/pageTitles';

const ManageProductCard = dynamic(() => import("../../../component/manageProductCard"), { ssr: false });
const TabsButton = dynamic(() => import("../../../component/tabs"), { ssr: false });
const SubHeader = dynamic(() => import("../../../component/subheader"), { ssr: false });

export const ManageProducts = () => {
  const goToAddProduct = ()=>{}
  return (
    <div>
      <div>
        <SubHeader title={manageProduct} />
        <TabsButton labels={['Active', 'Inactive', 'Promoted']} data={[<ManageProductCard editOrUpdate='Edit' />]} />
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

export default ManageProducts;
