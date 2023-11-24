import dynamic from 'next/dynamic';
import styles from './style.module.css'

const ManageProductCard = dynamic(() => import("../../../component/manageProductCard"), { ssr: false });
const TabsButton = dynamic(() => import("../../../component/tabs"), { ssr: false });
const SubHeader = dynamic(() => import("../../../component/subheader"), { ssr: false });

export const ManageProducts = () => {
  return (
    <div>
      <SubHeader title="Manage Inventory" />
      <TabsButton labels={['Active', 'Inactive', 'Promoted']} data={[<ManageProductCard editOrUpdate='Update' />]} />
    </div>
  );
}

export default ManageProducts;
