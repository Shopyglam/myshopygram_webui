"use client";
import * as React from "react";
import Box from "@mui/material/Box";
import Tabs, { tabsClasses } from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import SubHeader from "../../../components/subheader/page";
import { manageOrders } from "../../../core/constant";
import { Badge, Button } from "@mui/material";

export function ManageOrders() {
  const [value, setValue] = React.useState(0);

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

  return (
    <>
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
            />
          ))}
        </Tabs>
        {/* {renderTabContent()} */}
      </Box>
        <div className=" mx-auto bg-white rounded-lg border shadow-md">
          <div className="p-4 border-b">
            <div className="flex justify-between items-center mb-4">
              <h5 className="text-lg font-bold">Order #: 7848-571813-1069</h5>
              <Badge>FAILED</Badge>
            </div>
            <div className="flex">
              <img
                alt="Anarkali Kurti"
                className="rounded-md"
                height="100"
                src="https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/25_16958082453010_shopygram_image.jpg"
                style={{
                  aspectRatio: "100/100",
                  objectFit: "cover",
                }}
                width="100"
              />
              <div className="ml-4">
                <p className="text-sm">DATE: 13/02/24</p>
                <p className="font-bold">Anarkali Kurti</p>
                <p className="text-sm">STYLE NO: #S318185922</p>
                <p className="text-sm">SIZE: L</p>
                <p className="text-sm">QTY: 0</p>
                <p className="text-sm font-bold">
                  ₹443{" "}
                  <span className="line-through text-gray-500">₹1,999</span>{" "}
                  77.84% off
                </p>
                <p className="text-sm">CARRIER: Xpressbees</p>
              </div>
              <div className="flex flex-col justify-between ml-auto">
                {/* <ClipboardCheckIcon className="text-gray-500" />
    <PrinterIcon className="text-gray-500" /> */}
              </div>
            </div>
          </div>
          <div className="flex justify-between items-center p-4">
            <p className="text-sm ">Expires By: 15/02/24</p>
            {/* <span className='border-r-2'></span> */}
            <Button>Failed</Button>
          </div>
        </div>;
    </>
  );
}

export default ManageOrders;
