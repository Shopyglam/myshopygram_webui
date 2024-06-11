"use client";
import { Button, Skeleton, Tab, Tabs } from "@mui/material";
import { MSButton } from "../button/page";
import {
  Active_Product_Query,
  InActive_Product_Query,
  Promoted_Product_Query,
} from "@/graphql/queries/product";
import { useMutation, useQuery } from "@apollo/client";
import React, { useState } from "react";
// import TabsButton from "../tabs/page";
import style from "./style.module.css";
import { Promoted_Product_MUTATION, UnPromoted_Product_MUTATION } from "@/graphql/mutations/product";
// import client from "@/appolloClient";
import { promotedProduct, unPromotedProduct } from "@/services/products";
import { getAuthToken } from "@/services/auth";

interface Product {
  brand: string;
  description: string;
  price: number;
  discountedPrice: number;
  discountPercentage: number;
  views: number;
  sold: number;
  returnRate: number;
  rating: number;
  commission: number;
  styleNo: string;
  Category: string;
}

export default function ManageProductCardWeb() {
  const token=getAuthToken();
  const currentUrl = window.location.pathname;

  const [value, setValue] = React.useState(0);
  const [productData, setProductData] = useState<any>(null);

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    console.log(newValue);
    setValue(newValue);
  };
  
  console.log(token );
  
  // Fetch active products
  const {
    loading: activeLoading,
    error: activeError,
    data: activeData,
  } = useQuery(Active_Product_Query, {
    variables: { token  },
  });

  // Fetch inactive products
  const {
    loading: inActiveLoading,
    error: inActiveError,
    data: inActiveData,
  } = useQuery(InActive_Product_Query, {
    variables: { token },
  });

  // Fetch promoted products
  const {
    loading: promotedLoading,
    error: promotedError,
    data: promotedData,
  } = useQuery(Promoted_Product_Query, {
    variables: { token  },
  });

  // promoted up date api
  // const [promotedProductMutation] = useMutation(Promoted_Product_MUTATION, {
  //   client,
  // });
  // let promotedUpdate = promotedProduct(1,promotedProductMutation);

  //  // unpromoted up date api
  //  const [unPromotedProductMutation] = useMutation(UnPromoted_Product_MUTATION, {
  //   client,
  // });
  // let unPromotedUpdate = unPromotedProduct(1,promotedProductMutation);

  // Update productData based on tab selection
  React.useEffect(() => {
    if (value === 0) {
     

      setProductData(activeData?.myActiveproducts);
    } else if (value === 1) {
      console.log("hiid");
      setProductData(inActiveData?.myInactiveproducts);
    } else if (value === 2) {
      console.log("hii");
      setProductData(promotedData?.myPromotedproducts);
    }
    console.log(productData);
    console.log("hii",activeData?.myActiveproducts);
  }, [value, activeData, inActiveData, promotedData]);

  function gotToProduct(data:any): void {
 console.log(data);

  }
  if (activeLoading || inActiveLoading || promotedLoading) {
    return(
      <>
       <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-4">
            {Array.from({ length: 8 }).map((_, index) => (
              <div key={index}>
                <Skeleton variant="rectangular" width={210} height={118} />
                <Skeleton />
                <Skeleton width="40%" />
              </div>
            ))}
          </div>
      </>
    )
  }

  return (
    <>
      <div className={style.tabsContainer}>
        <Tabs
          variant="fullWidth"
          value={value}
          onChange={handleChange}
          aria-label="full width tabs example"
        >
          <Tab label="Active" />
          <Tab label="In Active" />
          <Tab label="Promoted" />
        </Tabs>
      </div>
        <div className="justify-between">
      {productData?.map((x:any,index:any) => (
        <div className=" rounded-lg p-4 shadow inline-block space-x-2 w-full sm:w-1/2 md:w-1/2 lg:w-1/2 xl:w-1/2 px-4" key={index} onClick={()=>{gotToProduct(x)}}>
          <div className="flex">
            <img
              alt="Product"
              className="rounded mr-4"
              height="80"
              src="https://prod-shopy-assets.s3.ap-south-1.amazonaws.com/products/5_17012485214871_shopygram_image.webp"
              style={{
                aspectRatio: "80/80",
                objectFit: "cover",
              }}
              width="80"
            />
            <div>
              <h3 className="text-lg">Style No: {x.styleno}</h3>
              <h3 className="text-lg">Brand: {x.name}</h3>
              <h3 className="text-lg">Category: {x.category.categorypath}</h3>
              <p className="text-sm text-gray-600">{x.description}</p>
            </div>
          </div>
          <div className="border-gray-200 mt-4 pt-4">
            <div className="flex justify-between">
              <div
                className="text-center"
                style={{
                  padding: "0px 15px",
                  borderRight: "1px solid lightgray",
                }}
              >
                <p className="text-lg font-semibold">{3}</p>
                <p className="text-xs text-gray-500">Color</p>
              </div>
              <div
                className="text-center"
                style={{
                  padding: "0px 15px",
                  borderRight: "1px solid lightgray",
                }}
              >
                <p className="text-lg font-semibold">{6}</p>
                <p className="text-xs text-gray-500">QTY</p>
              </div>
              <div
                className="text-center"
                style={{
                  padding: "0px 15px",
                  borderRight: "1px solid lightgray",
                }}
              >
                <p className="text-lg font-semibold">{5}%</p>
                <p className="text-xs text-gray-500">Size</p>
              </div>
              <div
                className="text-center"
                style={{
                  padding: "0px 15px",
                  borderRight: "1px solid lightgray",
                }}
              >
                <p className="text-lg font-semibold">{305}</p>
                <p className="text-xs text-gray-500">MRP</p>
              </div>
              <div className="text-center">
                <p className="text-lg font-semibold">{20}%</p>
                <p className="text-xs text-gray-500">SP</p>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-200 mt-4 pt-4">
            <div className="flex justify-between">
              <div
                className="text-center"
                style={{
                  padding: "0px 15px",
                  borderRight: "1px solid lightgray",
                }}
              >
                <p className="text-lg font-semibold">{x.stats.view}</p>
                <p className="text-xs text-gray-500">View</p>
              </div>
              <div
                className="text-center"
                style={{
                  padding: "0px 15px",
                  borderRight: "1px solid lightgray",
                }}
              >
                <p className="text-lg font-semibold">{x.stats.sold}</p>
                <p className="text-xs text-gray-500">Sold</p>
              </div>
              <div
                className="text-center"
                style={{
                  padding: "0px 15px",
                  borderRight: "1px solid lightgray",
                }}
              >
                <p className="text-lg font-semibold">{x.stats.return }%</p>
                <p className="text-xs text-gray-500">Return</p>
              </div>
              <div
                className="text-center"
                style={{
                  padding: "0px 15px",
                  borderRight: "1px solid lightgray",
                }}
              >
                <p className="text-lg font-semibold">{2.3}</p>
                <p className="text-xs text-gray-500">Rating</p>
              </div>
              <div className="text-center">
                <p className="text-lg font-semibold">{x.platformCommission}%</p>
                <p className="text-xs text-gray-500">Comm</p>
              </div>
            </div>
          </div>
          <div className="flex mt-4 space-x-4">
            <MSButton
              className="bgLightGray w-full iconColor"
              text="Unpromote"
            />
            <MSButton className="w-full bgLightGray iconColor" text="Post" />
            <MSButton
              className="w-full bgLightGray iconColor"
              text="Activate"
            />
            {/* <Button >
        Unpromote
        </Button>
        <Button className="w-full bgLightGray iconColor">Post</Button>
        <Button className="w-full bgLightGray iconColor">Activate</Button> */}
          </div>
        </div>
      ))}
      </div>
    </>
  );
}
