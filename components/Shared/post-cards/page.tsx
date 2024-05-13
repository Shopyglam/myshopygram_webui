"use client";
import React, { useEffect, useState } from "react";
import ImageList from "@mui/material/ImageList";
import ImageListItem from "@mui/material/ImageListItem";
import { Avatar, Card, CardHeader, Grid, IconButton,} from "@mui/material";
import MoreHorizIcon from "@mui/icons-material/MoreHoriz";
import styles from "../post-cards/style.module.css";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/swiper-bundle.css";
import { useRouter } from "next/navigation";
import MoreVertOutlinedIcon from "@mui/icons-material/MoreVertOutlined";
import FavoriteBorderOutlinedIcon from "@mui/icons-material/FavoriteBorderOutlined";
import { BottomDrawer } from "../drawer/page";
import FavoriteIcon from "@mui/icons-material/Favorite";
import { MSButton } from "../button/page";
import { useMutation, useQuery } from "@apollo/client";
import {
  Get_Following_Post_Query,
  Get_Recent_Post_Query,
  Get_Trending_Post_Query,
} from "@/graphql/queries/post";
import { getAuthToken } from "@/services/auth";
import { Create_Post_Report_MUTATION } from "@/graphql/mutations/post";
import client from "@/appolloClient";
import { CreateReport } from "@/services/createPostReport";
import Link from "next/link";
// interface DynamicImageProps {
//   imagesList?: any;
// }

// interface imagesListdata {
//   id?: number;
//   img?: any;
//   title?: string;
// }
// const itemData = [
//   {
//     img: [
//       "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/73_16971936965519_shopygram_image.webp",
//       "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/73_16971936965519_shopygram_image.webp",
//     ],
//     title: "Storage",
//     id: 1,
//   },
// ];

export default function PostCard(imagesList: any) {
  const token = getAuthToken();
  const router = useRouter();
  const currentPath = router.pathname;
  const [viewportWidth, setViewportWidth] = useState<number>();

  const postTypesList = ["Following", "Trending", "Recent"];
  const [postType, setPostType] = useState("Recent");
  const [productData, setProductData] = useState<any>([]);
  function handlePostTypeChange(newValue: string) {
    setPostType(newValue);
  }
  useEffect(() => {
    setViewportWidth(window.innerWidth);
  }, []); // Empty dependency array means this effect runs once after initial render
  const columns = viewportWidth ? (viewportWidth < 768 ? 2 : 4) : 4;
  let datad = [
    {
      name: "Hide Post",
      id: "5",
    },
    {
      name: "Turn of notification for newShirt",
      id: "2",
    },
    {
      name: "Report Post",
      id: "3",
    },

    {
      name: "Cancle",
      id: "4",
    },
  ];

  function goToPostDetail(data: any) {
    router.push(`/post-detail/${data.postId}`);
  }

  const [isLiked, setIsLiked] = useState(false); // State to track if the item is liked

  const handleLikeClick = () => {
    // Toggle the state when the user clicks on the like button
    setIsLiked((prevIsLiked) => !prevIsLiked);
  };

  // api integrate  following / trending  / recent
  let start = 0;
  let length = 30;

  const {
    loading: Following_DataLoading,
    error: Following_DataError,
    data: Following_Data,
    refetch: refetchFollowingData,
  } = useQuery(Get_Following_Post_Query, {
    variables: { start, length, token },
    skip: postType !== "Following",
  });

  const {
    loading: RecentDataLoading,
    error: RecentDataError,
    data: RecentData,
    refetch: refetchRecentData,
  } = useQuery(Get_Recent_Post_Query, {
    variables: { start, length },
    skip: postType !== "Recent",
  });

  const {
    loading: TrendingDataLoading,
    error: TrendingDataError,
    data: TrendingData,
    refetch: refetchTrendingData,
  } = useQuery(Get_Trending_Post_Query, {
    variables: { start, length },
    skip: postType !== "Trending",
  });

  useEffect(() => {
    // console.log(currentPath);
    //   const postData = postType === "Following" ? Following_Data : RecentData;
    //   console.log(postData);
    //   // setProductData(postData.findRecentPosts ? postData.findRecentPosts : postData.findFollowingPosts);
    //   setProductData(postData);
    if (postType === "Trending") {
      setProductData(TrendingData?.findRecentPosts);
    } else if (postType === "Following") {
      setProductData(Following_Data?.findFollowingPosts);
      // setProductData(inActiveData?.myInactiveproducts);
    } else if (postType === "Recent") {
      setProductData(RecentData?.findRecentPosts);
    }
    const fetchDataFunction =
      postType === "Following" ? refetchFollowingData : refetchRecentData;
    fetchDataFunction();
  }, [postType, refetchTrendingData, TrendingData, Following_Data, RecentData]);




  // ERROR HANDEL

  if (TrendingDataLoading || RecentDataLoading || Following_DataLoading) {
    return <p>Loading...</p>;
  }

  if (TrendingDataError || RecentDataError || Following_DataError) {
    return <p>Error fetching data.</p>;
  }
  return (
    <>
      {/* {currentPath == "/" ? ( */}
      <Grid container spacing={2} className="my-10">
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
      {/* ) : (
        ""
      )} */}

      <ImageList
        variant="masonry"
        cols={columns}
        gap={10}
        className={styles.feedCard}
      >
        {productData?.map((item: any, index: number) => (
          <div key={index + 1}>
            <ImageListItem>
              <div className="py-1">
                {currentPath !== "/search-explore" &&
                currentPath !== "/introduction" ? (
                  <Card className={`${styles.profileCard} shadow-none`}>
                     
                    <div className={styles.profileCard}>
                      <div></div>
                      <Link href="/seller/shop">
                      <img
                        src={`${item?.sellerImage}`}
                        alt="profile"
                        className={`${styles.avt_profile} inline-flex rounded-full`}
                      />
                      <span className="ml-3 fs-14 font-medium">
                        {item.shopName}
                      </span>
                      </Link>
                      <IconButton
                        aria-label="settings"
                        className={`mr-0 float-right p-0 ${styles.moreVertOut}`}
                      >
                        <BottomDrawer
                          buttonName={<MoreVertOutlinedIcon />}
                          tabsAndPathData={datad}
                          showIcon={false}
                          postId={item.id}
                        />
                      </IconButton>
                    </div>
                  </Card>
                ) : (
                  ""
                )}
              </div>
              <Swiper className="z-0 px-4">
                {item?.postmedias?.map((y: any, index: any) => (
                  <SwiperSlide
                    key={index + 1}
                    onClick={(e: any) => {
                      goToPostDetail(y);
                    }}
                  >
                    <div
                      style={{
                        borderRadius: "12px",
                        position: "relative",
                        overflow: "hidden",
                      }}
                    >
                      <img
                        style={{
                          width: "100%",
                          height: "100%",
                          objectFit: "cover",
                        }}
                        srcSet={`${y.media}?w=248&fit=crop&auto=format&dpr=2 2x`}
                        src={`${y.media}?w=248&fit=crop&auto=format`}
                        alt={item.caption}
                        loading="lazy"
                      />
                      <div
                        style={{
                          position: "absolute",
                          top: 0,
                          left: 0,
                          width: "100%",
                          height: "100%",
                          boxShadow:
                            "inset 8px 0 12px -8px rgba(218 210 210), inset -8px 0 12px -8px rgba(218 210 210), inset 0 8px 12px -8px rgba(218 210 210)",
                          borderRadius: "12px",
                        }}
                      />
                    </div>
                    <div className={`${styles.bottomtoplefts}`}>
                      {isLiked ? (
                        <FavoriteIcon
                          className="text-red-600 mb-2 text-3xl"
                          onClick={handleLikeClick} // Toggle the like state when clicked
                        />
                      ) : (
                        <FavoriteBorderOutlinedIcon
                          className="text-white mb-2 text-3xl"
                          onClick={handleLikeClick} // Toggle the like state when clicked
                        />
                      )}
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>

              {currentPath != "/search-explore" ? (
                <p className="fs-11 mt-2 ml-2 oneLine">{item.caption}</p>
              ) : (
                ""
              )}
            </ImageListItem>
          </div>
        ))}
      </ImageList>
    </>
  );
}
