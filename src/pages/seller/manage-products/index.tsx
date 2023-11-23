import ManageProductCard from "../../../component/manageProductCard"
import BasicTabs from "../../../component/sub-tabs"
import SubHeader from "../../../component/subheader"

export const ManageProducts = () => {
  return (
    <>
      <div>
        <SubHeader title="Manage Products" />
        <BasicTabs firstData={<ManageProductCard />} />
      </div>
    </>
  )
}

export default ManageProducts