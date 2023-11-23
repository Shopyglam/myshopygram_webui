import dynamic from 'next/dynamic';

const ManageProductCard = dynamic(() => import("../../../component/manageProductCard"), { ssr: false });
const BasicTabs = dynamic(() => import("../../../component/sub-tabs"), { ssr: false });
const SubHeader = dynamic(() => import("../../../component/subheader"), { ssr: false });

export const ManageProducts = () => {
  return (
    <div>
      <SubHeader title="Manage Products" />
      <BasicTabs firstData={<ManageProductCard />} />
    </div>
  );
}

export default ManageProducts;
