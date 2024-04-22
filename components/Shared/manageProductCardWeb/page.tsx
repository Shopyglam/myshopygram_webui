"use client";
import {
  Button,
  Tab,
  Tabs,
} from "@mui/material";
import { MSButton } from "../button/page";
import { Product_Query } from "@/graphql/queries/product";
import { useQuery } from "@apollo/client";
import React from "react";
// import TabsButton from "../tabs/page";
// import style from "./style.module.css";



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
  styleNo:string;
  Category:string;
}

export default function ManageProductCardWeb({ brand,
  description,
  price,
  discountedPrice,
  discountPercentage,
  views,
  sold,
  returnRate,
  rating,
  commission,styleNo,Category}: Product) {
  const currentUrl = window.location.pathname;

  const [value, setValue] = React.useState(0);

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };
//call product get api 

  const { loading, error, data } = useQuery(Product_Query);
console.log(data?.addresses);
console.log(description);

  return (
    <>
    <Tabs value={value} onChange={handleChange} centered>
        <Tab label="Item One" />
        <Tab label="Item Two" />
        <Tab label="Item Three" />
      </Tabs>
    <div className=" rounded-lg p-4 shadow inline-block space-x-2 w-full sm:w-1/2 md:w-1/2 lg:w-1/2 xl:w-1/2 px-2">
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
          <h3 className="text-lg">Style No: {styleNo}</h3>
            <h3 className="text-lg">Brand: {brand}</h3>
            <h3 className="text-lg">Category: {Category}</h3>
            <p className="text-sm text-gray-600">{description}</p>
            {/* <div className="flex items-baseline mt-2">
              <span className="text-xl font-semibold text-red-600">
                ₹{price}
              </span>
              <span className="text-sm text-gray-500 line-through ml-2">
                ₹{discountedPrice}
              </span>
              <span className="ml-2 bg-red-200 text-red-600 text-xs font-semibold px-2.5 py-0.5 rounded">
                {discountPercentage}% Off
              </span>
            </div> */}
          </div>
        </div>
        <div className="border-t border-gray-200 mt-4 pt-4">
          <div className="flex justify-between">
            <div className="text-center">
              <p className="text-lg font-semibold">{views}</p>
              <p className="text-xs text-gray-500">View</p>
            </div>
            <div className="text-center">
              <p className="text-lg font-semibold">{sold}</p>
              <p className="text-xs text-gray-500">Sold</p>
            </div>
            <div className="text-center">
              <p className="text-lg font-semibold">{returnRate}%</p>
              <p className="text-xs text-gray-500">Return</p>
            </div>
            <div className="text-center">
              <p className="text-lg font-semibold">{rating}</p>
              <p className="text-xs text-gray-500">Rating</p>
            </div>
            <div className="text-center">
              <p className="text-lg font-semibold">{commission}%</p>
              <p className="text-xs text-gray-500">Comm</p>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-200 mt-4 pt-4">
          <div className="flex justify-between">
            <div className="text-center">
              <p className="text-lg font-semibold">{views}</p>
              <p className="text-xs text-gray-500">View</p>
            </div>
            <div className="text-center">
              <p className="text-lg font-semibold">{sold}</p>
              <p className="text-xs text-gray-500">Sold</p>
            </div>
            <div className="text-center">
              <p className="text-lg font-semibold">{returnRate}%</p>
              <p className="text-xs text-gray-500">Return</p>
            </div>
            <div className="text-center">
              <p className="text-lg font-semibold">{rating}</p>
              <p className="text-xs text-gray-500">Rating</p>
            </div>
            <div className="text-center">
              <p className="text-lg font-semibold">{commission}%</p>
              <p className="text-xs text-gray-500">Comm</p>
            </div>
          </div>
        </div>
        <div className="flex mt-4 space-x-4">
          <MSButton className="bgLightGray w-full iconColor" text="Unpromote"/>
          <MSButton className="w-full bgLightGray iconColor" text="Post"/>
          <MSButton className="w-full bgLightGray iconColor" text="Activate"/>
          {/* <Button >
          Unpromote
          </Button>
          <Button className="w-full bgLightGray iconColor">Post</Button>
          <Button className="w-full bgLightGray iconColor">Activate</Button> */}
        </div>
      </div>
    </>
  );
}
