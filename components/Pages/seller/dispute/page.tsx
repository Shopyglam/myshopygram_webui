'use client'
import dynamic from 'next/dynamic';
import { dispute } from '../../../../core/constant';
const ManageProductCard = dynamic(() => import("../../../Shared/manageProductCard/page"), { ssr: false });
const TabsButton = dynamic(() => import("../../../Shared/tabs/page"), { ssr: false });
const SubHeader = dynamic(() => import("../../../Shared/subheader/page"), { ssr: false });

export const ManageProducts = () => {
    let disputeTabs = ['In-Process', 'Resolved', 'Rejected']
  return (
    <div>
      <SubHeader title={dispute} />
      <TabsButton labels={disputeTabs} data={[<ManageProductCard editOrUpdate='Update' />]} />
    </div>
  );
}

export default ManageProducts;