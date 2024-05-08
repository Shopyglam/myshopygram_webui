"use client";
import React, { useEffect, useState } from "react";
import ImageList from "@mui/material/ImageList";
import ImageListItem from "@mui/material/ImageListItem";
import { Avatar, Card, CardHeader, Grid, IconButton } from "@mui/material";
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
import { useQuery } from "@apollo/client";
import {
  Get_Following_Post_Query,
  Get_Recent_Post_Query,
} from "@/graphql/queries/post";
import { Token } from "@/services/auth";
interface DynamicImageProps {
  imagesList?: any;
}

interface imagesListdata {
  id?: number;
  img?: any;
  title?: string;
}
const itemData = [
  {
    img: [
      "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/73_16971936965519_shopygram_image.webp",
      "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/73_16971936965519_shopygram_image.webp",
    ],
    title: "Storage",
    id: 1,
  },
];

export default function PostCard({ imagesList = itemData }: DynamicImageProps) {
  const router = useRouter();
  const currentPath = router.pathname;
  const [viewportWidth, setViewportWidth] = useState<number>();

  const postTypesList = ["Following", "Trending", "Recent"];
  const [postType, setPostType] = useState("Trending");
  const [productData, setProductData] = useState<any>(null);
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

  function goToPostDetail() {
    router.push(`/post-detail/${2}`);
    console.log("hii");
  }

  const [isLiked, setIsLiked] = useState(false); // State to track if the item is liked

  const handleLikeClick = () => {
    // Toggle the state when the user clicks on the like button
    setIsLiked((prevIsLiked) => !prevIsLiked);
  };

  // console.log(typeof id);
  let start = 0;
  let length = 30;
  // const { loading: Following_DataLoading, error: Following_DataError, data: Following_Data } =  useQuery(
  //   postType === "Following"
  //   ? Get_Following_Post_Query
  //   : postType === "Recent"
  //   ? Get_Recent_Post_Query
  //   : Get_Recent_Post_Query, {
  //   variables: { start,length,Token },
  // });

  // const { loading: RecentDataLoading, error: RecentDataError, data: RecentData } =  useQuery(Get_Recent_Post_Query, {
  //   variables: { start,length },
  // });

  // React.useEffect(() => {
  //   const postData = postType === 'Trending' ? Following_Data : RecentData;
  //   console.log(postData);
  //   setProductData(postData);
  // }, [Following_Data, RecentData]);

  return (
    <>
      {currentPath == "/" ? (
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
      ) : (
        ""
      )}

      <ImageList
        variant="masonry"
        cols={columns}
        gap={10}
        className={styles.feedCard}
      >
        {imagesList.map((item: imagesListdata, index: number) => (
          <div key={index + 1}>
            <ImageListItem>
              <div className="py-2">
                {currentPath !== "/search-explore" &&
                currentPath !== "/introduction" ? (
                  <Card className={`${styles.profileCard} shadow-none`}>
                    <div className={styles.profileCard}>
                      <div></div>
                      <img
                        src={`${item?.img[0]}`}
                        alt="profile"
                        className={`${styles.avt_profile} inline-flex rounded-full`}
                      />
                      <span className="ml-3 fs-14 font-medium">
                        abdul
                      </span>
                      <IconButton
                        aria-label="settings"
                        className={`mr-0 float-right p-0 ${styles.moreVertOut}`}
                      >
                        <BottomDrawer
                          buttonName={<MoreVertOutlinedIcon />}
                          tabsAndPathData={datad}
                          showIcon={false}
                        />
                      </IconButton>
                    </div>
                  </Card>
                ) : (
                  ""
                )}
              </div>
              <Swiper className="z-0 px-4">
                {item?.img?.map((y: string, index: any) => (
                  <SwiperSlide
                    key={index + 1}
                    onClick={(e) => {
                      goToPostDetail();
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
                        srcSet={`${y}?w=248&fit=crop&auto=format&dpr=2 2x`}
                        src={`${y}?w=248&fit=crop&auto=format`}
                        alt={item.title}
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
                <p className="fs-11 mt-2 ml-2 oneLine">{item.title}</p>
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
