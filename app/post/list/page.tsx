import React from "react";
import PostEditCard from "../../../components/Pages/seller/post-edit-card/page";
import { Metadata } from "next";
import { genPageMetadata } from "@/app/seo";

const pageTitle = "Post List";

export const metadata: Metadata = genPageMetadata({
  title: pageTitle,
  description: 'page description',
})
export default function PostList() {
  // let postCard = [
  //   {
  //     img: "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp",
  //     description: "dfgsfrter utiyu hjkhlj dfgd",
  //     date: "25/05/2003",
  //   },
  //   {
  //     img: "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp",
  //     description: "sdfdfg dfgfgjh fghjh",
  //     date: "25/05/2003",
  //   },
  // ];
  let postTabs = ["Active", "InActive", "Archive"];
  return (
    <>
    <PostEditCard  postTabs={postTabs}/>
    </>
  );
}
