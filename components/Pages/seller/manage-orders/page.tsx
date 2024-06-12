"use client";
import * as React from "react";
import Box from "@mui/material/Box";
import Tabs, { tabsClasses } from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import SubHeader from "../../../Shared/subheader/page";
import { manageOrders, useIsMobile } from "../../../../core/constant";
import {
  Skeleton,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
} from "@mui/material";
import OrderCard from "@/components/Shared/seller-order-card/page";
import style from "./style.module.css";
import { MSButton } from "@/components/Shared/button/page";
import Layouts from "@/components/Pages/seller/Layouts";
import WebSubHeader from "@/components/Shared/webSubHeader/page";

export function ManageOrders() {
  const [value, setValue] = React.useState(0);
  const isMobile = useIsMobile();

  interface OrderLabels {
    id: string;
    label: string;
  }

  const ordersTabs: OrderLabels[] = [
    { id: "1", label: "All" },
    { id: "2", label: "Ordered" },
    { id: "3", label: "Accepted" },
    { id: "4", label: "Ready" },
    { id: "5", label: "Shipped" },
    { id: "6", label: "Delivered" },
    { id: "7", label: "Cancelled" },
    { id: "8", label: "Failed" },
    { id: "9", label: "Undelivered" },
    { id: "10", label: "Return Requested" },
    { id: "11", label: "Return Approved" },
    { id: "12", label: "Return Shipped" },
    { id: "13", label: "Return Received" },
    { id: "14", label: "Refunded" },
  ];

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };

  const renderTabContent = () => {
    const selectedTab = ordersTabs[value];

    switch (selectedTab?.id) {
      case "1":
        return <div>0000000</div>;
      case "2":
        return <div>1111111</div>;
      case "3":
        return <div>2222222</div>;
      case "4":
        return <div>3333333</div>;
      case "5":
        return <div>4444444</div>;
      case "6":
        return <div>5555555</div>;
      case "7":
        return <div>6666666</div>;
      case "8":
        return <div>7777777</div>;
      case "9":
        return <div>8888888</div>;
      case "10":
        return <div>9999999</div>;
      case "11":
        return <div>1010101</div>;
      case "12":
        return <div>11.11.11</div>;
      case "13":
        return <div>12121212</div>;
      case "14":
        return <div>13131313</div>;
      default:
        return null;
    }
  };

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
      Size: "8",
      QTY: "50",
      S_P: "3500",
      Expire_date: "25/06/24",
      Status: "Breached",
      // Action
    },
    {
      SKU_ID: "4844458589",
      System_ID: "4844458589",
      Brand: "Krockers",
      Color: "Black",
      Size: "8",
      QTY: "50",
      S_P: "3500",
      Expire_date: "25/06/24",
      Status: "Breached",
      // Action
    },
    {
      SKU_ID: "4844458589",
      System_ID: "4844458589",
      Brand: "Krockers",
      Color: "Black",
      Size: "8",
      QTY: "50",
      S_P: "3500",
      Expire_date: "25/06/24",
      Status: "Breached",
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
  //skeleton

  // if (tableRowData) {
  //   return (
  //     <Table>
  //   <TableHead>
  //     <TableRow>
  //       {Array.from(new Array(11)).map((_, index) => (
  //         <TableCell key={index}>
  //           <Skeleton variant="rectangular" height={20} />
  //         </TableCell>
  //       ))}
  //     </TableRow>
  //   </TableHead>
  //   <TableBody>
  //     {Array.from(new Array(3)).map((_, rowIndex) => (
  //       <TableRow key={rowIndex}>
  //         {Array.from(new Array(11)).map((_, cellIndex) => (
  //           <TableCell key={cellIndex}>
  //             <Skeleton variant="rectangular" height={20} />
  //           </TableCell>
  //         ))}
  //       </TableRow>
  //     ))}
  //   </TableBody>
  // </Table>
  //   );
  // }

  return (
    <Layouts>
      {isMobile ? (
        <div>
          <SubHeader title={manageOrders} />
          <Box
            sx={{
              flexGrow: 1,
              width: "100%",
            }}
          >
            <Tabs
              value={value}
              onChange={handleChange}
              variant="scrollable"
              scrollButtons
              aria-label="visible arrows tabs example"
              sx={{
                [`& .${tabsClasses.scrollButtons}`]: {
                  "&.Mui-disabled": { opacity: 0.2 },
                },
              }}
            >
              {ordersTabs.map((tab) => (
                <Tab
                  key={tab.id}
                  label={tab.label}
                  className="pl-1 pr-5 normal-case"
                  sx={{
                    color: "inherit",
                    "&.Mui-selected": {
                      color: "#7D2C42",
                    },
                  }}
                />
              ))}
            </Tabs>
            {renderTabContent()}
          </Box>
          <OrderCard
            orderNumber="7848-571813-1069"
            status="FAILED"
            date="13/02/24"
            productName="Anarkali Kurti"
            styleNo="#S318185922"
            size="L"
            quantity={0}
            price={443}
            discount={77.84}
            carrier="Xpressbees"
            imageUrl="https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/25_16958082453010_shopygram_image.jpg"
            expiresBy="15/02/24"
          />
        </div>
      ) : (
        <div className={`overflow-x-hidden`}>
          <WebSubHeader title={manageOrders} />
          <div className="flex flex-col md:flex-row">
            <div className={`overflow-hidden ${style.paymentData}`}>
              <div className="flex space-x-2 bgLightGray">
                <Box
                  sx={{
                    flexGrow: 1,
                    width: "100%",
                  }}
                >
                  <Tabs
                    value={value}
                    onChange={handleChange}
                    variant="scrollable"
                    scrollButtons
                    aria-label="visible arrows tabs example"
                    sx={{
                      [`& .${tabsClasses.scrollButtons}`]: {
                        "&.Mui-disabled": { opacity: 0.2 },
                      },
                    }}
                  >
                    {ordersTabs.map((tab) => (
                      <Tab
                        key={tab.id}
                        label={tab.label}
                        className="pl-1 pr-5 normal-case fs-13 py-0"
                        sx={{
                          color: "inherit",
                          "&.Mui-selected": {
                            color: "#7D2C42",
                          },
                        }}
                      />
                    ))}
                  </Tabs>
                </Box>
              </div>
              <div>
                <Table className={`mx-1 my-2 ${style.tableWidth}`}>
                  <TableHead>
                    <TableRow className="bgBlushPink">
                      <TableCell className="fs-12 textPurple font-semibold px-2 py-3 text-center">
                        Product details
                      </TableCell>
                      <TableCell className="fs-12 textPurple  font-semibold px-2 py-3  text-center">
                        SKU ID
                      </TableCell>
                      <TableCell className="fs-12 textPurple font-semibold px-2 py-3 text-center">
                        System ID
                      </TableCell>
                      <TableCell className="fs-12 textPurple font-semibold px-2 py-3 text-center">
                        Brand
                      </TableCell>
                      <TableCell className="fs-12 textPurple font-semibold px-2 py-3 text-center">
                        Color
                      </TableCell>
                      <TableCell className="fs-12 textPurple font-semibold px-2 py-3 text-center">
                        Size
                      </TableCell>
                      <TableCell className="fs-12 textPurple font-semibold px-2 py-3 text-center">
                        QTY
                      </TableCell>
                      <TableCell className="fs-12 textPurple font-semibold px-2 py-3 text-center">
                        S.P
                      </TableCell>
                      <TableCell className="fs-12 textPurple font-semibold px-2 py-3 text-center">
                        Expire date
                      </TableCell>
                      <TableCell className="fs-12 textPurple font-semibold px-2 py-3 text-center">
                        Status
                      </TableCell>
                      <TableCell className="fs-12 textPurple font-semibold px-2 py-3 text-center">
                        Action
                      </TableCell>
                    </TableRow>
                  </TableHead>

                  <TableBody>
                    <TableRow className="border-red-600">
                      <TableCell
                        className={`px-2 py-0 fs-11 borderBlushPink ${style.tableBodyBorder} ${style.borderLeftNone}`}
                      >
                        <div className="flex items-center space-x-2">
                          <img
                            alt="Product"
                            className="h-12 w-10 rounded"
                            src="https://prod-shopy-assets.s3.ap-south-1.amazonaws.com/products/5_17012707305278_shopygram_image.webp"
                            style={{
                              aspectRatio: "50/50",
                              objectFit: "cover",
                            }}
                          />
                          <div>
                            <div className="fs-11">
                              {" "}
                              <span className="font-semibold">Order ID</span> :
                              4844458
                            </div>
                            <div className="fs-11">
                              {" "}
                              <span className="font-semibold">Style No</span> :
                              4844458
                            </div>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell
                        className={`px-2 py-0 fs-11 borderBlushPink ${style.tableBodyBorder}`}
                      >
                        4844458589
                      </TableCell>
                      <TableCell
                        className={`px-2 py-0 fs-11 borderBlushPink ${style.tableBodyBorder}`}
                      >
                        4844458589
                      </TableCell>
                      <TableCell
                        className={`px-2 py-0 fs-11 borderBlushPink ${style.tableBodyBorder}`}
                      >
                        Krockers
                      </TableCell>
                      <TableCell
                        className={`px-2 py-0 fs-11 borderBlushPink ${style.tableBodyBorder}`}
                      >
                        Black
                      </TableCell>
                      <TableCell
                        className={`px-2 py-0 fs-11 borderBlushPink ${style.tableBodyBorder}`}
                      >
                        8
                      </TableCell>
                      <TableCell
                        className={`px-2 py-0 fs-11 borderBlushPink ${style.tableBodyBorder}`}
                      >
                        50
                      </TableCell>
                      <TableCell
                        className={`px-2 py-0 fs-11 borderBlushPink ${style.tableBodyBorder}`}
                      >
                        3500
                      </TableCell>
                      <TableCell
                        className={`px-2 py-0 fs-11 borderBlushPink ${style.tableBodyBorder}`}
                      >
                        25/06/24
                      </TableCell>
                      <TableCell
                        className={`px-2 py-0 fs-11 borderBlushPink ${style.tableBodyBorder}`}
                      >
                        Breached
                      </TableCell>
                      <TableCell
                        className={`px-2 py-2 fs-11  borderBlushPink ${style.tableBodyBorder} ${style.borderRightNone}`}
                      >
                        <div className="flex flex-col space-y-1.5 ">
                          <MSButton
                            text="Accept"
                            color="bgRedMaroon"
                            size="small"
                            className="h-5 fs-11 px-4 font-medium"
                          />
                          <MSButton
                            text="Reject"
                            size="small"
                            className="h-5 msCardBgColor fs-11 px-4 text-black font-semibold"
                          />
                        </div>
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </div>
            </div>
          </div>
        </div>
      )}
    </Layouts>
  );
}

export default ManageOrders;
