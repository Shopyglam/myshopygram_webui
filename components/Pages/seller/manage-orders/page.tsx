"use client";
import * as React from "react";
import Box from "@mui/material/Box";
import Tabs, { tabsClasses } from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import SubHeader from "../../../Shared/subheader/page";
import { manageOrders } from "../../../../core/constant";
import { Badge, Button } from "@mui/material";
import OrderCard from "@/components/Shared/seller-order-card/page";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
} from "@mui/material";
import { MSButton } from "@/components/Shared/button/page";

export function ManageOrders() {
  // const [value, setValue] = React.useState(0);

  // interface OrderLabels {
  //   id: string;
  //   label: string;
  // }

  // const ordersTabs: OrderLabels[] = [
  //   { id: "1", label: "All" },
  //   { id: "2", label: "Ordered" },
  //   { id: "3", label: "Accepted" },
  //   { id: "4", label: "Ready" },
  //   { id: "5", label: "Shipped" },
  //   { id: "6", label: "Delivered" },
  //   { id: "7", label: "Cancelled" },
  //   { id: "8", label: "Failed" },
  //   { id: "9", label: "Undelivered" },
  //   { id: "10", label: "Return Requested" },
  //   { id: "11", label: "Return Approved" },
  //   { id: "12", label: "Return Shipped" },
  //   { id: "13", label: "Return Received" },
  //   { id: "14", label: "Refunded" },
  // ];

  // const handleChange = (event: React.SyntheticEvent, newValue: number) => {
  //   setValue(newValue);
  // };

  // const renderTabContent = () => {
  //   const selectedTab = ordersTabs[value];

  //   switch (selectedTab?.id) {
  //     case "1":
  //       return <div>0000000</div>;
  //     case "2":
  //       return <div>1111111</div>;
  //     case "3":
  //       return <div>2222222</div>;
  //     case "4":
  //       return <div>3333333</div>;
  //     case "5":
  //       return <div>4444444</div>;
  //     case "6":
  //       return <div>5555555</div>;
  //     case "7":
  //       return <div>6666666</div>;
  //     case "8":
  //       return <div>7777777</div>;
  //     case "9":
  //       return <div>8888888</div>;
  //     case "10":
  //       return <div>9999999</div>;
  //     case "11":
  //       return <div>1010101</div>;
  //     case "12":
  //       return <div>11.11.11</div>;
  //     case "13":
  //       return <div>12121212</div>;
  //     case "14":
  //       return <div>13131313</div>;
  //     default:
  //       return null;
  //   }
  // };

  // <>
  //   <SubHeader title={manageOrders} />
  //   <Box
  //     sx={{
  //       flexGrow: 1,
  //       width: "100%",
  //     }}
  //   >
  //     <Tabs
  //       value={value}
  //       onChange={handleChange}
  //       variant="scrollable"
  //       scrollButtons
  //       aria-label="visible arrows tabs example"
  //       sx={{
  //         [`& .${tabsClasses.scrollButtons}`]: {
  //           "&.Mui-disabled": { opacity: 0.2 },
  //         },
  //       }}
  //     >
  //       {ordersTabs.map((tab) => (
  //         <Tab
  //           key={tab.id}
  //           label={tab.label}
  //           className="pl-1 pr-5 normal-case"
  //         />
  //       ))}
  //     </Tabs>
  //   </Box>
  //   <OrderCard
  //     orderNumber="7848-571813-1069"
  //     status="FAILED"
  //     date="13/02/24"
  //     productName="Anarkali Kurti"
  //     styleNo="#S318185922"
  //     size="L"
  //     quantity={0}
  //     price={443}
  //     discount={77.84}
  //     carrier="Xpressbees"
  //     imageUrl="https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/25_16958082453010_shopygram_image.jpg"
  //     expiresBy="15/02/24"
  //   />
  // </>
  // <>
  const commissions = [
    {
      SKU_ID: "4844458589",
      System_ID: "4844458589",
      Brand: "Krockers",
      Color: "Black",
      Size:"8",
      QTY:'50',
      S_P:'3500',
      Expire_date:'25/06/24',
      Status:'Breached',
      // Action
    },
    {
      SKU_ID: "4844458589",
      System_ID: "4844458589",
      Brand: "Krockers",
      Color: "Black",
      Size:"8",
      QTY:'50',
      S_P:'3500',
      Expire_date:'25/06/24',
      Status:'Breached',
      // Action
    },
    {
      SKU_ID: "4844458589",
      System_ID: "4844458589",
      Brand: "Krockers",
      Color: "Black",
      Size:"8",
      QTY:'50',
      S_P:'3500',
      Expire_date:'25/06/24',
      Status:'Breached',
      // Action
    },
  ];

  const topTable = [
    "All",
    "Pending",
    "Accepted",
    "Ready",
    "Shipped",
    "Delivered",
    "Cancelled",
    "Undelivered",
  ];

  const tableRowData = [
    "Product details",
    "SKU ID",
    "System ID",
    "Brand",
    "Color",
    "Size",
    "QTY",
    "S.P",
    "Expire date",
    "Status",
    "Action",
  ];

  // const totalCommission = commissions.reduce(
  //   (acc, commission) => acc + parseFloat(commission.earning.replace("₹", "")),
  //   0
  // );

  return (
    <>
      <SubHeader title="Manage Order" />
      <div className="p-1 mt-5 shadow">
        <div className="flex items-center justify-between border-b p-4 msBgGrayColor">
          {topTable.map((x) => (
            <p>{x}</p>
          ))}
        </div>
        {/* <div className="mt-4 mb-6">
      <h2 className="text-lg font-medium">Total Commissions</h2>
    </div> */}
        <Table className={`w-full my-5`}>
          <TableHead>
            <TableRow className="text-center bgSoftPeach">
            {tableRowData.map((x) => (
            <TableCell className="fs-16 textPurple">{x}</TableCell>
          ))}
              
              {/* <TableCell className="fs-16 textPurple">Order No</TableCell>
              <TableCell className="fs-16 textPurple">Commission</TableCell>
              <TableCell className="fs-16 textPurple">Earning</TableCell> */}
            </TableRow>
          </TableHead>
          <TableBody className="w-full">
            {commissions.map((data, index) => (
              <TableRow key={index}>
                 <TableCell className="fs-16"></TableCell>
                <TableCell className="fs-16">{data.SKU_ID}</TableCell>
                <TableCell className="fs-16">{data.System_ID}</TableCell>
                <TableCell className="fs-16">{data.Brand}</TableCell>
                <TableCell className="fs-16">{data.Color}</TableCell>
                <TableCell className="fs-16">{data.Size}</TableCell>
                <TableCell className="fs-16">{data.QTY}</TableCell>
                <TableCell className="fs-16">{data.S_P}</TableCell>
                <TableCell className="fs-16">{data.Expire_date}</TableCell>
                <TableCell className="fs-16">{data.Status}</TableCell>
                <TableCell className="fs-16"> <MSButton text="Accept"/></TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </>
  );
}

export default ManageOrders;
