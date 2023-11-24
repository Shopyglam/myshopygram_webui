import dynamic from 'next/dynamic';

const ManageProductCard = dynamic(() => import("../../../component/manageProductCard"), { ssr: false });
const TabsButton = dynamic(() => import("../../../component/sub-tabs"), { ssr: false });
const SubHeader = dynamic(() => import("../../../component/subheader"), { ssr: false });

export const ManageProducts = () => {
  return (
    <div>
      <SubHeader title="Manage Products" />
      <TabsButton labels={['Active', 'Inactive', 'Promoted']} data={[<ManageProductCard />]} />
    </div>
  );
}

export default ManageProducts;
