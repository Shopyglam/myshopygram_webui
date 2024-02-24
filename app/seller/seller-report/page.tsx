import { genPageMetadata } from "@/app/seo";
import SalesReport from "@/components/Pages/seller/sales-report/page";
import { Metadata } from "next";


const pageTitle = 'Seller Report';

export const metadata: Metadata = genPageMetadata({
  title: pageTitle,
  description: 'page description',
})

export  default function ReportPage(){
    return(
        <>
        <SalesReport/>
        </>
    )
}