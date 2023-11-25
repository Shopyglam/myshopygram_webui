import dynamic from 'next/dynamic';
import styles from './style.module.css'

const ManageProductCard = dynamic(() => import("../../../component/manageProductCard"), { ssr: false });
const TabsButton = dynamic(() => import("../../../component/tabs"), { ssr: false });
const SubHeader = dynamic(() => import("../../../component/subheader"), { ssr: false });

export const ManagePost = () => {
  let tabsName = ['ACTIVE', 'INACTIVE', 'ARCHIVE']
  return (
    <div>
      <SubHeader title="Your Posts" />
      <TabsButton labels={tabsName} data={[<ManageProductCard editOrUpdate='Update' />]} />
    </div>
  );
}

export default ManagePost;
