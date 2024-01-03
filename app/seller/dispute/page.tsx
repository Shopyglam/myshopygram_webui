import dynamic from 'next/dynamic';
import styles from './style.module.css'
import { dispute } from '../../../core/constant';

const ManageProductCard = dynamic(() => import("../../../components/manageProductCard/page"), { ssr: false });
const TabsButton = dynamic(() => import("../../../components/tabs/page"), { ssr: false });
const SubHeader = dynamic(() => import("../../../components/subheader/page"), { ssr: false });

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
