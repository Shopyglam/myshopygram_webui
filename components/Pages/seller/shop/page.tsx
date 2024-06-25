"use client";
import React, { useState, useEffect } from "react";
import Avatar from "@mui/material/Avatar";
import CameraAltIcon from "@mui/icons-material/CameraAlt";
import style from "./style.module.css";
import MasonryImageList from "../../../Shared/post-cards/page";
import Chip from "@mui/material/Chip";
import Stack from "@mui/material/Stack";
import {
  Box,
  Button,
  DialogProps,
  Grid,
  IconButton,
  Link,
  Skeleton,
} from "@mui/material";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import { MSButton } from "../../../Shared/button/page";
import dynamic from "next/dynamic";
import styles from "../../../../app/style.module.css";
import FilterAltIcon from "@mui/icons-material/FilterAlt";
import { DynamicFabButton } from "../../../Shared/fabButton/page";
import { ScrollDialogg } from "../../../Shared/group-dialog/page";
import { ResellerCard } from "../../../Shared/reseller-card/page";
import Searchs from "../../search/page";
import FilterPage from "@/app/seller/shop/filter/page";
import CategoryList from "@/components/Shared/category/page";
import CollectionList from "@/components/Shared/grid-collection/page";
import { WishlistCard } from "../../../Shared/wishlist-card/page";
import Share from "@/components/Shared/share/page";
import { useMutation, useQuery } from "@apollo/client";
import { Get_Seller_Info } from "@/graphql/queries/sellerInfo";
import { Seller_Follower_MUTATION } from "@/graphql/mutations/sellerInfo";
import client from "@/appolloClient";
import { sellerFollowers } from "@/services/sellerFollower";
import { MyProduct_Query } from "@/graphql/queries/product";
import Swipers from "@/components/Shared/swipers/page";
import { Get_My_Post_Query } from "@/graphql/queries/post";
import { getAuthToken } from "@/services/auth";
const ManageProductCard = dynamic(
  () => import("../../../Shared/manageProductCard/page"),
  { ssr: false }
);

let datas = [
  {
    sellerImageUrl: [
      "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/111_16983895536557_shopygram_image.webp",
    ],
    sellerName: "collection1",
    count: 1,
  },
  {
    sellerImageUrl: [
      "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/111_16983895536557_shopygram_image.webp",
    ],
    sellerName: "collection2",
    count: 2,
  },
  {
    sellerImageUrl: [
      "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/111_16983895536557_shopygram_image.webp",
    ],
    sellerName: "collection3",
    count: 3,
  },
  {
    sellerImageUrl: [
      "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/111_16983895536557_shopygram_image.webp",
    ],
    sellerName: "Legging",
    count: 4,
  },
  {
    sellerImageUrl: [
      "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/111_16983895536557_shopygram_image.webp",
    ],
    sellerName: "Maternity",
    count: 5,
  },
  {
    sellerImageUrl: [
      "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/111_16983895536557_shopygram_image.webp",
    ],
    sellerName: "Sarees",
    count: 6,
  },
  {
    sellerImageUrl: [
      "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/111_16983895536557_shopygram_image.webp",
    ],
    sellerName: "Winter Wear",
    count: 7,
  },
  {
    sellerImageUrl: [
      "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/111_16983895536557_shopygram_image.webp",
    ],
    sellerName: "Anarkali set",
    count: 8,
  },
];

const itemData = [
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

const ShopPage: React.FC = () => {
  const token = getAuthToken();
  // Fetch seller api
  const { loading, error, data } = useQuery(Get_Seller_Info);
  console.log(data?.getSellerInfo);

  // // call following api post api
  const [SellerfollowMutation] = useMutation(Seller_Follower_MUTATION, {
    client,
  });
  // const handleFollowClick = () => {
  //   const sellerFollow = sellerFollowers(1, SellerfollowMutation);
  //   // Update UI to reflect follow status
  //   setIsFollowing(true);
  // };

  const [isFollowing, setIsFollowing] = useState(false);
  const [open, setOpen] = React.useState(false);
  const [scroll, setScroll] = React.useState<DialogProps["scroll"]>("paper");

  const handleClickOpen = (scrollType: DialogProps["scroll"]) => () => {
    setOpen(true);
    setScroll(scrollType);
  };
  const gotToProductList = () => {};
  const gotToPostList = () => {};
  const gotToFollowers = () => {};
  const handleDelete = () => {};
  const goBack = () => {};
  const productPage = () => {
    console.log("clicked");
  };

  // const [buttonType, setButtonType] = useState("Follow");

  const handleButtonTypeChange = () => {
    console.log("kkk");

    const sellerFollow = sellerFollowers(1, SellerfollowMutation);
    setIsFollowing(true);
  };

  // Floating button
  const FloatingButton: React.FC = () => {
    const [isVisible, setIsVisible] = useState(true);

    useEffect(() => {
      const handleScroll = () => {
        const isScrolled = window.scrollY > 0;
        setIsVisible(!isScrolled);
      };

      window.addEventListener("scroll", handleScroll);

      return () => {
        window.removeEventListener("scroll", handleScroll);
      };
    }, []);

    const handleClick = () => {
      console.log("Button clicked!");
      //  logic fr handleclick
    };

    // // Fetch my products api
    let ids = "1";
    const {
      loading: promotedLoading,
      error: promotedError,
      data: promotedData,
    } = useQuery(MyProduct_Query, {
      variables: { ids },
    });

    return (
      isVisible && (
        <div className="fabStyle" onClick={handleClick}>
          {/* You can customize the icon or content of the button */}
          <DynamicFabButton iconName={<FilterAltIcon />} />
        </div>
      )
    );
  };

  const {
    loading: PostDataLoading,
    error: PostDataError,
    data: PostData,
    refetch: refetchPostData,
  } = useQuery(Get_My_Post_Query, {
    variables: { token },
  });

  console.log(PostData);

  if (PostDataLoading) {
    return (
      <>
        <div className="bgSoftPeach p-1 py-4 my-3 relative">
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6}>
              <div>
                <div className="inline-flex">
                  {/* Avatar */}
                  <Skeleton variant="circle" width={80} height={140} />
                  <div className="mt-10 ml-10">
                    {/* Name */}
                    <Skeleton
                      variant="text"
                      width={120}
                      height={30}
                      className="my-5"
                    />
                    {/* Username */}
                    <Skeleton variant="text" width={80} height={30} />
                  </div>
                </div>

                {/* Description */}
                <Skeleton variant="text" width={"80%"} height={60} />

                {/* Followed by */}
                <Skeleton variant="text" width={"60%"} height={16} />
              </div>
            </Grid>

            <Grid item xs={12} sm={5}>
              <div
                className="mt-10"
                style={{ alignItems: "center", textAlign: "center" }}
              >
                {/* Statistics */}
                <Grid container className="text-center mb-5">
                  <Grid item xs={4}>
                    <Skeleton variant="text" width={40} height={20} />
                    <Skeleton variant="text" width={40} height={16} />
                  </Grid>
                  <Grid item xs={4}>
                    <Skeleton variant="text" width={40} height={20} />
                    <Skeleton variant="text" width={40} height={16} />
                  </Grid>
                  <Grid item xs={4}>
                    <Skeleton variant="text" width={40} height={20} />
                    <Skeleton variant="text" width={40} height={16} />
                  </Grid>
                </Grid>
                {/* Follow Button */}
                <Skeleton variant="text" width={400} height={40} />
              </div>
            </Grid>
          </Grid>

          <div
            style={{
              position: "absolute",
              top: "20px",
              right: "16px",
              width: "29px",
            }}
          >
            {/* Share Button */}
            <Skeleton width={30} height={30} />
          </div>
        </div>
        <Skeleton variant="rectangular" width={1000} height={60} className="my-8"/>
        <main className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 py-2 md:py-4 md:px-2">
          {Array(6)
            .fill()
            .map((_, index) => (
              <div
                key={index}
                className="relative group overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-transform duration-300 ease-in-out hover:-translate-y-2"
              >
                <Skeleton height={240} width={300} />
                <div className="bg-white p-2 dark:bg-gray-950">
                  <Skeleton height={24} width={`80%`} />
                  <Skeleton height={16} width={`60%`} />
                  <Skeleton height={20} width={`40%`} />
                </div>
                <Skeleton height={40} width={`100%`} />
              </div>
            ))}
        </main>
      </>
    );
  }

  return (
    <>
      <div className="bgSoftPeach p-1 py-4 my-3 relative">
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6}>
            <div>
              <div className="inline-flex">
                <Avatar
                  className={style.avatar}
                  src="https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/29_16959067555671_shopygram_image.jpeg"
                ></Avatar>

                <div className="mt-5">
                  <h1 className="text-xl font-semibold">The Fancy Label</h1>
                  <p className="text-sm text-gray-500">@Faisal Khan</p>
                </div>
              </div>

              <p className="text-sm mx-4 my-6">
                Fashionshop is a jeans manufacturer based in Mumbai allowing
                distribution chennel in pan india
              </p>

              <p className="text-sm mx-4">
                Followed by: <strong>@Adidas</strong> and{" "}
                <strong>4 more</strong>
              </p>
            </div>
          </Grid>

          <Grid item xs={12} sm={5}>
            <div
              className="mt-10"
              style={{ alignItems: "center", textAlign: "center" }}
            >
              <Grid container className="text-center mb-5">
                <Grid item xs={4} onClick={gotToProductList}>
                  <strong>105</strong>
                  <br />
                  <p className="fs-14">Products</p>
                </Grid>
                <Grid item xs={4} onClick={gotToPostList}>
                  <strong>102</strong> <br />
                  <p className="fs-14">Post</p>
                </Grid>
                <Grid item xs={4} onClick={gotToFollowers}>
                  <strong>98</strong> <br />
                  <p className="fs-14">Followers</p>
                </Grid>
              </Grid>
              <MSButton
                className={`${isFollowing ? styles.active : styles.inactive}
                   rounded-full 
                   ${style.FollowBtn}
                   `}
                color="msSecondaryBgColor"
                text={isFollowing ? "Following" : "Follow"}
                onClick={handleButtonTypeChange}
              />
            </div>
          </Grid>
        </Grid>
        <div
          style={{
            position: "absolute",
            top: "20px",
            right: "16px",
            width: "29px",
          }}
        >
          {/* <img
            src="https://cdn.myshopyglam.com/asset/0_17091023945095_shopygram_image.webp"
            alt="share"
          /> */}
          <Share
            path="abcd"
            shareButtons={
              <img
                src="https://cdn.myshopyglam.com/asset/0_17091023945095_shopygram_image.webp"
                alt="share"
                width="30px"
                className="mt-2"
              />
            }
          />
        </div>
      </div>

      <div>
        <CollectionList collectiondata={datas} />
      </div>
      <div className="px-3 py-4 my-4 bgSoftPeach">
        <div className="flex items-center">
          <div className="flex-shrink-0">
            <p className="font-bold mt-2 fs-20">My Product</p>
          </div>
          <div className="flex-grow mx-3">
            <Searchs
              text="Search..."
              // size="xs"
              className="rounded-full bg-white"
            />
          </div>
          <div className="flex-shrink-0">
            <p
              className="float-right font-bold textPirple mt-2 cursor-pointer"
              onClick={productPage}
            >
              See all
            </p>
          </div>
        </div>
      </div>
      <main className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4 py-2 md:py-4 md:px-2">
        <div className="relative group overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-transform duration-300 ease-in-out hover:-translate-y-2">
          <Link href="#" className="absolute inset-0 z-10" prefetch={false}>
            <span className="sr-only">View</span>
          </Link>
          <img
            src="https://prod-shopy-assets.s3.ap-south-1.amazonaws.com/products/5_17012610339617_shopygram_image.webp"
            alt="Product 1"
            width={300} // Adjusted width
            height={240} // Adjusted height
            className="object-cover w-full"
          />
          <div className="bg-white p-2 dark:bg-gray-950">
            {" "}
            {/* Reduced padding */}
            <h3 className="font-bold text-lg">Floral Maxi Dress</h3>{" "}
            {/* Reduced font size */}
            <p className="text-xs text-gray-500">
              Elegant and comfortable
            </p>{" "}
            {/* Reduced font size */}
            <h4 className="font-semibold text-md md:text-lg">$59.99</h4>{" "}
            {/* Reduced font size */}
          </div>
          {/* <MSButton text="Add To Cart" className="w-full bgRedMaroon" /> */}
        </div>
        <div className="relative group overflow-hidden rounded-lg shadow-lg hover:shadow-xl transition-transform duration-300 ease-in-out hover:-translate-y-2">
          <Link href="#" className="absolute inset-0 z-10" prefetch={false}>
            <span className="sr-only">View</span>
          </Link>
          <img
            src="https://prod-shopy-assets.s3.ap-south-1.amazonaws.com/products/5_17012610339617_shopygram_image.webp"
            alt="Product 1"
            width={300} // Adjusted width
            height={240} // Adjusted height
            className="object-cover w-full"
          />
          <div className="bg-white p-2 dark:bg-gray-950">
            {" "}
            {/* Reduced padding */}
            <h3 className="font-bold text-lg">Floral Maxi Dress</h3>{" "}
            {/* Reduced font size */}
            <p className="text-xs text-gray-500">
              Elegant and comfortable
            </p>{" "}
            {/* Reduced font size */}
            <h4 className="font-semibold text-md md:text-lg">$59.99</h4>{" "}
          </div>
        </div>
      </main>
      <div>
        <div className="px-3 py-4 my-4 bgSoftPeach">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <p className="font-bold mt-2 fs-20">My Post</p>
            </div>
            <div className="flex-grow mx-3">
              <Searchs
                text="Search..."
                // size="xs"
                className="rounded-full bg-white"
              />
            </div>
            <div className="flex-shrink-0">
              <p
                className="float-right font-bold textPirple mt-2 cursor-pointer"
                onClick={productPage}
              >
                See all
              </p>
            </div>
          </div>
        </div>
        <div>
          {/* <MasonryImageList imagesList={itemData} /> */}
          <Swipers imagesList={PostData?.getMyPosts} />
        </div>
      </div>
      <br />
    </>
  );
};

export default ShopPage;

// export default Shoppage;
