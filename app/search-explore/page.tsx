import dynamic from "next/dynamic";
import React from "react";
import MasonryImageList from "../../components/Shared/post-cards/page";
import Searchs from "../../components/Pages/search/page";
import  Card  from "@mui/material/Card";
const TabsButton = dynamic(() => import("../../components/Shared/tabs/page"), { ssr: false });
import CardContent from "@mui/material/CardContent";
import Grid from "@mui/material/Grid";
import { Metadata } from "next";
import { genPageMetadata } from "../seo";

const pageTitle = "Search Explore";
export const metadata: Metadata = genPageMetadata({
  title: pageTitle,
  description: 'page description',
})

export default function Explore() {
  const itemData = [
    {
      img: [
        "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/73_16971936965519_shopygram_image.webp",
        "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/73_16971936965519_shopygram_image.webp",
      ],
      title: "Storage",
      id: 10,
    },
    {
      img: [
        "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp",
        "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp",
      ],
      title: "Storage",
      id: 11,
    },
    {
      img: [
        "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp",
        "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp",
      ],
      title: "Storage",
      id: 12,
    },
    {
      img: [
        "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp",
        "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp",
      ],
      title: "Storage",
      id: 13,
    },
    {
      img: [
        "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp",
        "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp",
      ],
      title: "Storage",
      id: 14,
    },
    {
      img: [
        "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp",
        "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp",
      ],
      title: "Storage",
      id: 15,
    },
    {
      img: [
        "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp",
        "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp",
      ],
      title: "Storage",
      id: 16,
    },
    {
      img: [
        "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp",
        "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp",
      ],
      title: "Storage",
      id: 17,
    },
    {
      img: [
        "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp",
        "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp",
      ],
      title: "Storage",
      id: 18,
    },
    {
      img: [
        "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp",
        "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp",
      ],
      title: "Storage",
      id: 19,
    },
    {
      img: [
        "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp",
        "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp",
      ],
      title: "Candle",
      id: 20,
    },
    {
      img: [
        "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp",
        "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp",
        "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp",
      ],
      title: "Coffee table",
      id: 21,
    },
  ];
  let myImg = [
    "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp",
    "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp",
    "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp",
    "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp",
  ];
  let exploreTabs=[
    'Product',
    'Shop',
    'Post',
  ]
  return (
    <>
      <Searchs
        text="Search Product, Post, Shop"
        size="large"
        className="w-full rounded-full mt-2"
      />
      <br />
      <br />
      <TabsButton labels={exploreTabs} data={[<MasonryImageList imagesList={itemData} />]}/>
      <Card>
        <CardContent>
          <Grid container spacing={1} className="text-center">
          <Grid item xs={4} className="inline-block">
          <strong>Tip Top</strong>
          <p>abcd</p>
          </Grid>
          <Grid item xs={4} className="inline-block">
          <strong>Followers</strong>
          <p>13</p>
          </Grid>
          <Grid item xs={4} className="inline-block">
          <strong>Products</strong>
          <p>43</p>
          </Grid>
          </Grid>
        </CardContent>
        <Grid container spacing={1} className="inline-block">
          <Grid item xs={1} className="inline-block mb-5">
            <img src={myImg[0]} alt="" className="rounded-full mb-5" />
          </Grid>
          {myImg.map((item: any) => (
            <Grid item xs={2.7} className="inline-block mb-5">
              <img src={item} alt="item" />
            </Grid>
          ))}
        </Grid>
      </Card>
    </>
  );
}
