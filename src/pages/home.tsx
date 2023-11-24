import MasonryImageList from "../component/imageslider";
import StoryList from "../component/story";
import React, { useState } from "react";
import { MSButton } from "../component/button";
import { Grid } from "@mui/material";
import styles from "../component/tabs/style.module.css";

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

let storydata = [
  {
    sellerImageUrl:
      "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp",
    sellerName: "Name1",
    count: 1,
  },
  {
    sellerImageUrl:
      "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp",
    sellerName: "Name2",
    count: 2,
  },
  {
    sellerImageUrl:
      "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp",
    sellerName: "Name3",
    count: 3,
  },
  {
    sellerImageUrl:
      "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp",
    sellerName: "Name4",
    count: 4,
  },
];
const Home2: React.FC = () => {
  const postTypesList = ["Following", "Trending", "For You"];
  const [postType, setPostType] = useState("Trending");
  const [loading, setLoading] = useState(false);
  function handlePostTypeChange(newValue: string) {
    setPostType(newValue);
  }

  const handleClick = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
    }, 2000);
  };
  return (
    <>
    <Grid container spacing={2} >
    {postTypesList.map((type) => (
      <Grid item xs={4} key={type}>
        <MSButton
          className={postType === type ? styles.active : styles.inactive}
          color="msSecondaryBgColor"
          text={type}
          onClick={() => handlePostTypeChange(type)}
        />
      </Grid>
    ))}
  </Grid>
      <StoryList storydata={storydata} />
      <MasonryImageList imagesList={itemData} />
    </>
  );
};

export default Home2;
