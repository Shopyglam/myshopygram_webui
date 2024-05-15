"use client";
import dynamic from "next/dynamic";
import React, { useState } from "react";
import MasonryImageList from "../../components/Shared/post-cards/page";
import Searchs from "../../components/Pages/search/page";
import Card from "@mui/material/Card";
const TabsButton = dynamic(() => import("../../components/Shared/tabs/page"), {
  ssr: false,
});
import CardContent from "@mui/material/CardContent";
import Grid from "@mui/material/Grid";
import { Metadata } from "next";
import { genPageMetadata } from "../seo";
import Swipers from "@/components/Shared/swipers/page";
import { Get_Search_Post_Query } from "@/graphql/queries/post";
import { useLazyQuery } from "@apollo/client";
import { Box, Tab, Tabs } from "@mui/material";

const pageTitle = "Search Explore";
export const metadata: Metadata = genPageMetadata({
  title: pageTitle,
  description: "page description",
});

const tabProps = (index: number) => ({
  id: `simple-tab-${index}`,
  "aria-controls": `simple-tabpanel-${index}`,
});

export default function Explore() {
  const [searchQuery, setSearchQuery] = useState("");
  const [
    getPosts,
    { loading: postDataLoading, error: postDataError, data: postData },
  ] = useLazyQuery(Get_Search_Post_Query);
  const [activeTab, setActiveTab] = useState(0); // Default tab

  const handleSearch = () => {
    if (searchQuery.trim() !== "") {
      getPosts({ variables: { searchStr: searchQuery } });
    } else {
      // setPostData(null);
    }
  };

  const handleKeyDown = (e: any) => {
    if (e.key === "Enter") {
      handleSearch();
    }
  };

  const handleChange = (event: React.SyntheticEvent, newValue: number) => {
    setActiveTab(newValue);
  };

  let myImg = [
    "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp",
    "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp",
    "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp",
    "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp",
  ];
  let exploreTabs = ["Product", "Shop", "Post"];

  return (
    <>
      <Searchs
        text="Search Product, Post, Shop"
        size="large"
        className="w-full rounded-full my-5 px-2"
        value={searchQuery}
        onChange={(e: any) => setSearchQuery(e.target.value)}
        onKeyDown={handleKeyDown}
      />
      <br />
      <br />
      <Swipers imagesList={postData?.search} />
      {searchQuery.trim() !== "" && (
        <>
          {postDataLoading && <p>Loading...</p>}
          {postDataError && <p>Error: {postDataError.message}</p>}
          {postData && (
            <>
              <Tabs
                value={activeTab}
                onChange={handleChange}
                variant="fullWidth"
                aria-label="full width tabs example"
              >
                {exploreTabs.map((tab: any, index: number) => (
                  <Tab key={index} {...tabProps(index)} label={tab} />
                ))}
              </Tabs>
              {activeTab === 0 && (
                // Content for the 'Product' tab
                <div>Product Tab Content</div>
              )}
              {activeTab === 1 && (
                // Content for the 'Shop' tab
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
                      <img
                        src={myImg[0]}
                        alt=""
                        className="rounded-full mb-5"
                      />
                    </Grid>
                    {myImg.map((item: any, index: number) => (
                      <Grid
                        key={index}
                        item
                        xs={2.7}
                        className="inline-block mb-5"
                      >
                        <img src={item} alt="item" />
                      </Grid>
                    ))}
                  </Grid>
                </Card>
              )}
              {activeTab === 2 && (
                // Content for the 'Post' tab
                <Swipers imagesList={postData.search} />
              )}
            </>
          )}
        </>
      )}
    </>
  );
}
