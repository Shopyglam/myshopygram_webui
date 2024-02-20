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
    return(
        <>
        <SubHeader title={likesPage}/>
        <MasonryImageList imagesList={itemData}/>
        </>
    )
}