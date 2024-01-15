"use client";
import { MSButton } from "@/components/button/page";
import CategoryList from "@/components/category/page";
import PostCard from "@/components/post-cards/page";
import Grid from "@mui/material/Grid";
import React, { useState } from "react";
import styles from "../app/home.module.css";
import StoryList from "@/components/story/page";
import FollowingIcon from "../public/icons/Following.svg";
import PlusIcon from "../public/icons/Plus.svg";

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
    count: PlusIcon.src,
  },
  {
    sellerImageUrl:
      "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/111_16983895536557_shopygram_image.webp",
    sellerName: "Kurtis",
    count: FollowingIcon.src,
  },
  {
    sellerImageUrl:
      "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/111_16983895536557_shopygram_image.webp",
    sellerName: "Tops & Tunics",
    count: PlusIcon.src,
  },
  {
    sellerImageUrl:
      "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/111_16983895536557_shopygram_image.webp",
    sellerName: "Legging",
    count: FollowingIcon.src,
  },
  {
    sellerImageUrl:
      "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/111_16983895536557_shopygram_image.webp",
    sellerName: "Maternity",
    count: PlusIcon.src,
  },
  {
    sellerImageUrl:
      "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/111_16983895536557_shopygram_image.webp",
    sellerName: "Sarees",
    count: FollowingIcon.src,
  },
  {
    sellerImageUrl:
      "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/111_16983895536557_shopygram_image.webp",
    sellerName: "Winter Wear",
    count: FollowingIcon.src,
  },
  {
    sellerImageUrl:
      "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/111_16983895536557_shopygram_image.webp",
    sellerName: "Anarkali set",
    count: PlusIcon.src,
  },
];
const MainPage: React.FC = () => {
  const postTypesList = ["Following", "Trending", "For You"];
  const [postType, setPostType] = useState("Trending");
  function handlePostTypeChange(newValue: string) {
    setPostType(newValue);
  }
  return (
    <main style={{ margin: "auto 10%" }}>
      <CategoryList categorydata={storyData} />
      <StoryList storydata={storyData} />
      <Grid container style={{ margin: "50px auto" }}>
        {postTypesList.map((type, index) => (
          <Grid item xs={1.9} key={type} style={{ margin: "0 12px" }}>
            <MSButton
              className={`fs-18 ${styles.feedTabsBtn} ${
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

export default MainPage;
