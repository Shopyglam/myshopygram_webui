import { genPageMetadata } from "@/app/seo";
import AddProduct from "@/components/Pages/seller/add-product/page";
import ResellerCommission from "@/components/Pages/seller/reseller-commission/page";
import { Metadata } from "next";


const pageTitle = "Reseller Commission";
export const metadata: Metadata = genPageMetadata({
    title: pageTitle,
    description: 'page description',
  })
export default function CommissionPage(){
    return(
        <>
        <ResellerCommission/>
        {/* <AddProduct/> */}
        </>
    )
}