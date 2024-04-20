"use client";
import SubHeader from "@/components/Shared/subheader/page";
import { Table, TableBody, TableCell, TableHead,TableRow,} from "@mui/material";
import Layouts from '@/components/Pages/seller/Layouts'
import WebSubHeader from "@/components/Shared/webSubHeader/page";
import { useIsMobile } from "@/core/constant";

export default function ResellerCommission() {
  const isMobile = useIsMobile();
  const commissions = [
    {
      orderNumber: "7843-111681-3569",
      date: "19 Jan 24",
      commission: "@12%",
      earning: "₹200",
    },
    {
      orderNumber: "7843-624369-9958",
      date: "17 Jan 24",
      commission: "@16%",
      earning: "₹600",
    },
    {
      orderNumber: "7843-651953-3029",
      date: "17 Jan 24",
      commission: "@19%",
      earning: "₹900",
    },
  ];

  const totalCommission = commissions.reduce(
    (acc, commission) => acc + parseFloat(commission.earning.replace("₹", "")),
    0
  );

  return (
    <Layouts>
      {!isMobile ? <WebSubHeader title={'Affiliate Commission'} /> : <SubHeader title={'Affiliate Commission'}/>}
      <div className="p-6">
        <div className="flex items-center justify-between border-b p-4 msBgGrayColor">
          <h1 className="text-xl font-semibold textPurple">Total</h1>
          <span className="text-xl font-semibold textPurple">
            ₹{totalCommission.toFixed(2)}
          </span>
        </div>
        {/* <div className="mt-4 mb-6">
      <h2 className="text-lg font-medium">Total Commissions</h2>
    </div> */}
        <Table className={`w-full my-5`}>
          <TableHead>
            <TableRow className="text-center bgSoftPeach">
              <TableCell className="fs-16 textPurple">Date</TableCell>
              <TableCell className="fs-16 textPurple">Order No</TableCell>
              <TableCell className="fs-16 textPurple">Commission</TableCell>
              <TableCell className="fs-16 textPurple">Earning</TableCell>
            </TableRow>
          </TableHead>
          <TableBody className="w-full">
            {commissions.map((data, index) => (
              <TableRow key={index}>
                <TableCell className="fs-16">{data.date}</TableCell>
                <TableCell className="fs-16">{data.orderNumber}</TableCell>
                <TableCell className="fs-16">{data.commission}</TableCell>
                <TableCell className="fs-16">{data.earning}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </Layouts>
  );
}
