"use client";
import { MSButton } from "@/components/button/page";
import CategoryList from "@/components/category/page";
import PostCard from "@/components/post-cards/page";
import Grid from "@mui/material/Grid";
import React, { useState } from "react";
import styles from "../app/home.module.css";
import StoryList from "@/components/story/page";

const data = [
  {
    img: [
      "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/73_16971936965519_shopygram_image.webp",
      "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/73_16971936965519_shopygram_image.webp",
    ],
    title: "Storage",
    id: 1,
  },
  {
    img: [
      "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp",
      "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp",
    ],
    title: "Storage",
    id: 2,
  },
  {
    img: [
      "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp",
      "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp",
    ],
    title: "Storage",
    id: 3,
  },
  {
    img: [
      "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp",
      "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp",
    ],
    title: "Storage",
    id: 4,
  },
  {
    img: [
      "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp",
      "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp",
    ],
    title: "Storage",
    id: 5,
  },
  {
    img: [
      "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp",
      "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp",
    ],
    title: "Storage",
    id: 6,
  },
  {
    img: [
      "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp",
      "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp",
    ],
    title: "Storage",
    id: 7,
  },
  {
    img: [
      "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp",
      "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp",
    ],
    title: "Storage",
    id: 8,
  },
  {
    img: [
      "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp",
      "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp",
    ],
    title: "Storage",
    id: 9,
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
let storyData = [
  {
    sellerImageUrl:
      "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/111_16983895536557_shopygram_image.webp",
    sellerName: "kurta set",
    count: 1,
  },
  {
    sellerImageUrl:
      "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/111_16983895536557_shopygram_image.webp",
    sellerName: "Kurtis",
    count: 2,
  },
  {
    sellerImageUrl:
      "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/111_16983895536557_shopygram_image.webp",
    sellerName: "Tops & Tunics",
    count: 3,
  },
  {
    sellerImageUrl:
      "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/111_16983895536557_shopygram_image.webp",
    sellerName: "Legging",
    count: 4,
  },
  {
    sellerImageUrl:
      "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/111_16983895536557_shopygram_image.webp",
    sellerName: "Maternity",
    count: 5,
  },
  {
    sellerImageUrl:
      "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/111_16983895536557_shopygram_image.webp",
    sellerName: "Sarees",
    count: 6,
  },
  {
    sellerImageUrl:
      "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/111_16983895536557_shopygram_image.webp",
    sellerName: "Sarees",
    count: 6,
  },
  {
    sellerImageUrl:
      "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/111_16983895536557_shopygram_image.webp",
    sellerName: "Winter Wear",
    count: 7,
  },
  {
    sellerImageUrl:
      "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/111_16983895536557_shopygram_image.webp",
    sellerName: "Anarkali set",
    count: 8,
  },
  {
    sellerImageUrl:
      "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/111_16983895536557_shopygram_image.webp",
    sellerName: "Jeans",
    count: 6,
  },
  {
    sellerImageUrl:
      "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/111_16983895536557_shopygram_image.webp",
    sellerName: "Shirt",
    count: 6,
  },
  {
    sellerImageUrl:
      "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/111_16983895536557_shopygram_image.webp",
    sellerName: "Winter Wear",
    count: 7,
  },
  {
    sellerImageUrl:
      "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/111_16983895536557_shopygram_image.webp",
    sellerName: "Anarkali set",
    count: 8,
  },
  {
    sellerImageUrl:
      "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/111_16983895536557_shopygram_image.webp",
    sellerName: "Jeans",
    count: 6,
  },
  {
    sellerImageUrl:
      "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/111_16983895536557_shopygram_image.webp",
    sellerName: "Shirt",
    count: 6,
  },
];
const HomePage: React.FC = () => {
  const postTypesList = ["Following", "Trending", "For You"];
  const [postType, setPostType] = useState("Trending");
  function handlePostTypeChange(newValue: string) {
    setPostType(newValue);
  }
  return (
    <main className="px-1">
      <CategoryList categorydata={storyData} />
      <StoryList storydata={storyData} />
      <Grid container spacing={1}>
        {postTypesList.map((type) => (
          <Grid item xs={4} sm={3} md={2} lg={2} key={type}>
            <MSButton
              className={`${styles.feedTabsBtn} ${
                postType === type ? styles.active : styles.inactive
              } msBlackColor `}
              color="msSecondaryBgColor"
              text={type}
              onClick={() => handlePostTypeChange(type)}
            />
          </Grid>
        ))}
      </Grid>

      <PostCard imagesList={data} />
    </main>
  );
};

//API

// import React from "react";
// async function get() {
//   const response = await fetch('https://jsonplaceholder.typicode.com/comments', {
//   })
//   return await response.json();
// }
// const git = async () => {
//   const data = await get();
//   return (
//       <div className="bg-white	text-black	">
//           {data && Array.isArray(data) && data.map((data: any) =>
//               <div key={data.id}>
//                   <h1>{data.id}</h1>
//                   <h2>
//                       <b>Name :</b> {data.name}
//                   </h2>
//                   <h3>
//                       <b>Email :</b> {data.email}
//                   </h3>
//                   <h3>
//                       <b>Description :</b> {data.body}
//                   </h3>
//               </div>
//           )}
//       </div>
//   )
// };
// export default git;

export default HomePage;
