import React from "react";
import MasonryImageList from "../../../components/Pages/post-cards/page";
import SubHeader from "../../../components/Shared/subheader/page";
import { likesPage } from '../../../core/constant'
import { Metadata } from "next";
import { siteMetadata } from "@/data/siteMetadata";

const pageTitle = 'Like page';

export const metadata: Metadata = {
    metadataBase: new URL(siteMetadata.siteUrl),
    title: {
      default: `${pageTitle}` ,
      template: `%s | ${siteMetadata.title}`,
    },
}

export default function LikesPage(){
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
          id: 10,
        },
        {
          img: [
            "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp",
            "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp",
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
          id: 10,
        },
        {
          img: [
            "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp",
            "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp",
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
          id: 10,
        },
        {
          img: [
            "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp",
            "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp",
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
          id: 10,
        },
        {
          img: [
            "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp",
            "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp",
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
          id: 10,
        },
        {
          img: [
            "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp",
            "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp",
          ],
          title: "Candle",
          id: 11,
        },
        {
          img: [
            "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp",
            "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp",
            "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp",
          ],
          title: "Coffee table",
          id: 12,
        },
      ];
    return(
        <>
        <SubHeader title={likesPage}/>
        <MasonryImageList imagesList={itemData}/>
        </>
    )
}