'use client'
import dynamic from 'next/dynamic';
import { dispute, useIsMobile } from '../../../../core/constant';
const ManageProductCard = dynamic(() => import("../../../Shared/manageProductCard/page"), { ssr: false });
const TabsButton = dynamic(() => import("../../../Shared/tabs/page"), { ssr: false });
const SubHeader = dynamic(() => import("../../../Shared/subheader/page"), { ssr: false });
import Layouts from '@/components/Pages/seller/Layouts'
import WebSubHeader from '@/components/Shared/webSubHeader/page';

export const ManageProducts = () => {
  let disputeTabs = ['In-Process', 'Resolved', 'Rejected']
  const isMobile = useIsMobile();
  return (
    <Layouts>
      <div>
        {!isMobile ? <WebSubHeader title={dispute} /> : <SubHeader title={dispute} />}
        <TabsButton labels={disputeTabs} data={[<ManageProductCard editOrUpdate='Update' />]} />
      </div>
    </Layouts>
  );
}

export default ManageProducts;