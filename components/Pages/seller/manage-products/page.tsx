'use client'
import dynamic from 'next/dynamic';
import styles from './style.module.css'
import { DynamicFabButton } from '../../../Shared/fabButton/page';
import { manageProduct } from '../../../../core/constant';
import {PlusIcon} from '../../../Shared/MUI-icons/page';

const ManageProductCard = dynamic(() => import("../../manageProductCard/page"), { ssr: false });
const TabsButton = dynamic(() => import("../../../Shared/tabs/page"), { ssr: false });
const SubHeader = dynamic(() => import("../../../Shared/subheader/page"), { ssr: false });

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
