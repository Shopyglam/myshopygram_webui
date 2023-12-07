import dynamic from 'next/dynamic';
import styles from './style.module.css'
import { dispute } from '../../../data/pageTitles';

const ManageProductCard = dynamic(() => import("../../../component/manageProductCard"), { ssr: false });
const TabsButton = dynamic(() => import("../../../component/tabs"), { ssr: false });
const SubHeader = dynamic(() => import("../../../component/subheader"), { ssr: false });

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
