"use client";
import Avatar from "@mui/material/Avatar";
import Card from "@mui/material/Card";
import IconButton from "@mui/material/IconButton";
import { BottomDrawer } from "../drawer/page";
import styles from "./style.module.css";
import MoreVertOutlinedIcon from "@mui/icons-material/MoreVertOutlined";
import { MSButton } from "../button/page";
import Grid from "@mui/material/Grid";
import IconButtons from "../icon-button/page";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import "swiper/swiper-bundle.css";
import commentIcon from "../../../public/icons/icons comment.svg";
import { POST_DETAIL } from "../../../core/routes";
import { Metadata } from "next";
import shareIcon from "../../../public/icons/icons share.svg";
import FavoriteBorderOutlinedIcon from "@mui/icons-material/FavoriteBorderOutlined";
import { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/swiper-bundle.css";
import { useIsMobile } from "@/core/constant";
import PostCard from "../post-cards/page";
import Share from "@/components/Shared/share/page";
import client from "@/appolloClient";
import { useMutation, useQuery } from "@apollo/client";
import { Seller_Follower_MUTATION } from "@/graphql/mutations/sellerInfo";
import { sellerFollowers } from "@/services/sellerFollower";
import SubHeader from "../subheader/page";
import {
  Get_Post_With_Id_Query,
  Get_Similar_Mix_Post_Query,
  Get_Similar_Post_Query,
} from "@/graphql/queries/post";
import { useRouter } from "next/router";
import Swipers from "../swipers/page";
import CommentModal from "@/app/post-detail/comment";
import { Button, Link, Skeleton } from "@mui/material";
// export const metadata: Metadata = {
//   title: "Post Detail page page",
//   description: "This is post detail Page",
// };

interface settingDatas {
  name: string;
  id: string;
}

interface postDatas {
  img: any;
  id: string;
  title: string;
}

// let abcd = true;
export default function PostDetailCard({
  itemData = [],
  settingdatad = [],
}: any) {
  const [id, setId] = useState(Number);
  useEffect(() => {
    let parts = window.location.pathname.split("/");
    let postId = Number(parts[parts.length - 1]);
    setId(postId);
  }, []);

  const [isFollowing, setIsFollowing] = useState(false);
  const isMobile = useIsMobile();
  const [commentModalOpen, setCommentModalOpen] = useState(false);
  // const setCommentModalOpen = () => {
  //   console.log("Open Modal");
  //   return <CommentModal/>;
  // };

  // // call following api post api
  const [SellerfollowMutation] = useMutation(Seller_Follower_MUTATION, {
    client,
  });
  const handleFollowClick = () => {
    const sellerFollow = sellerFollowers(1, SellerfollowMutation);
    // Update UI to reflect follow status
    setIsFollowing(true);
  };

  let start = 0;
  let length = 30;
  let sellerId = 1;
  let categoriesId = 4;

  // call post by id api  let id ='3';
  const {
    loading: postDataLoading,
    error: postDataError,
    data: postData,
  } = useQuery(Get_Post_With_Id_Query, {
    variables: { id, start, length, sellerId, categoriesId },
    skip: !id,
  });
  console.log(postData?.getPost?.caption);

  // Get_Similar_Post_Query
  const {
    loading: SimilarDataLoading,
    error: SimilarDataError,
    data: SimilarData,
  } = useQuery(Get_Similar_Post_Query, {
    variables: { id, start, length, sellerId, categoriesId },
    skip: !id,
  });

  // Get_Similar_Post_Query mix
  const {
    loading: SimilarMixDataLoading,
    error: SimilarMixDataError,
    data: SimilarMixData,
  } = useQuery(Get_Similar_Mix_Post_Query, {
    variables: { id, start, length, sellerId, categoriesId },
    skip: !id,
  });

  // if (postDataLoading || SimilarDataLoading || SimilarMixDataLoading) {
  //   return <p>Loading...</p>;
  // }

  // if (postDataError || SimilarDataError) {
  //   return <p>Error fetching data.</p>;
  // }

  // skeleton
  if (postDataLoading || SimilarDataLoading || SimilarMixDataLoading) {
    return (
      <>
        <div className="mb-10">
          <Grid container spacing={2} className="my-2">
            {/* Left Section Skeleton */}
            <Grid item xs={12} sm={7} md={7} lg={7} xl={7} className="flex">
              <Grid item xs={12} sm={6} md={6} lg={6} xl={6} className="pr-4">
                <Skeleton variant="rectangular" width="100%" height={480} />
              </Grid>
              <Grid
                item
                xs={12}
                sm={6}
                md={6}
                lg={6}
                xl={6}
                container
                spacing={1}
              >
                {[...Array(4)].map((_, index) => (
                  <Grid item xs={6} key={index}>
                    <Skeleton variant="rectangular" width="100%" height={236} />
                  </Grid>
                ))}
              </Grid>
            </Grid>
            {/* Right Section Skeleton */}
            <Grid item xs={12} sm={5} md={5} lg={5} xl={5} className="px-4">
              <Skeleton variant="rectangular" width="100%" height={100} />
              <Skeleton variant="text" height={50} />
              <Skeleton variant="text" height={30} />
              <Skeleton variant="rectangular" width="100%" height={50} />
            </Grid>
          </Grid>
        </div>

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
    <div className={`mb-10 ${styles.full_content}`}>
      {!isMobile ? (
        <div>
          <Grid container spacing={2} className="my-2">
            {/* Left Section */}
            <Grid item xs={12} sm={7} md={7} lg={7} xl={7} className="flex">
              <Grid item xs={12} sm={6} md={6} lg={6} xl={6} className="pr-4">
                {/* Image with icons */}
                <div style={{ position: "relative" }}>
                  {/* Main image */}
                  <img
                    src={postData?.getPost?.postmedias[0].media}
                    alt=""
                    className="rounded-lg"
                    style={{ width: "100%", height: "480px", maxWidth: "100%" }}
                  />
                  <div
                    className={`${styles.bottomtoplefts}`}
                    style={{ position: "absolute", bottom: "2%", left: "85%" }}
                  >
                    <FavoriteBorderOutlinedIcon className="text-white mb-2 text-3xl" />
                    <img
                      src={commentIcon.src}
                      alt="comment"
                      width="30px"
                      onClick={() => setCommentModalOpen(true)}
                    />
                    {commentModalOpen && <CommentModal />}
                    <Share
                      path={POST_DETAIL}
                      shareButtons={
                        <img
                          src={shareIcon.src}
                          alt="share"
                          width="30px"
                          className="mt-2"
                        />
                      }
                    />
                  </div>
                </div>
              </Grid>
              {/* Additional images */}
              <Grid
                item
                xs={12}
                sm={6}
                md={6}
                lg={6}
                xl={6}
                container
                justifyContent="flex-start"
                spacing={1}
              >
                {itemData[0].img.map((x: any, index: number) => (
                  <Grid item xs={6} key={index} justifyContent="flex-start">
                    <img
                      src={x}
                      alt=""
                      className="rounded-lg"
                      style={{
                        width: "100%",
                        height: "236px",
                      }}
                    />
                  </Grid>
                ))}
              </Grid>
            </Grid>
            {/* Right Section */}
            <Grid item xs={12} sm={5} md={5} lg={5} xl={5} className="px-4">
              {/* Card with header */}
              <Card
                className={`mb-4 pl-3 ${styles.header} relative bgSoftPeach`}
              >
                <IconButton edge="start" color="inherit">
                  <ChevronLeftIcon className="text-3xl" />
                </IconButton>
                <div className="flex">
                  <div className="mr-1">
                    <Avatar
                      src={itemData[0].img[0]}
                      className={`${styles.userProfileImg}`}
                    />
                  </div>
                  <div className="m-auto">
                    <p className={`fs-18 font-medium oneLine`}>
                      {postData?.getPost?.shopName}
                    </p>
                  </div>
                </div>
                <div className=" absolute right-2">
                  <MSButton
                    size="small"
                    text={isFollowing ? "Following" : "Follow"}
                    color={isFollowing ? "bgRedMaroon" : "msSecondaryBgColor"}
                    className="rounded-2xl px-3.5 h-7 fs-12"
                    onClick={handleFollowClick}
                  />
                  <IconButton aria-label="settings" className="h-7">
                    <BottomDrawer
                      buttonName={<MoreVertOutlinedIcon />}
                      tabsAndPathData={settingdatad}
                      showIcon={false}
                    />
                  </IconButton>
                </div>
              </Card>

              {/* Description */}
              <div className={`${styles.descriptionContain}`}>
                <h1 className="font-bold mb-3 fs-16">JENNI KAYNE</h1>
                <p className="text-justify fs-13">
                  {postData?.getPost?.caption}
                  {/* Description text */}
                  {/* Material: 100% cotton for softness and breathability Fisherman
                  knit pattern for a classic, rugged look Versatile crew
                  neckline and relaxed fit for easy layering Ribbed cuffs and
                  hem for a secure and comfortable fit Timeless design suitable
                  for various occasions */}
                </p>
                {/* Price */}
                <h3 className={`font-normal mt-3 fs-24 ${styles.productPrice}`}>
                  Price: ₹{postData?.getPost?.price}
                </h3>
              </div>

              {/* Shop Now button */}
              <MSButton
                text="Shop Now"
                color="bgRedMaroon"
                className={`rounded-full  ${styles.btn_wid} fs-17`}
              />
            </Grid>
          </Grid>
        </div>
      ) : (
        <div>
          <SubHeader title="Post Detail" />
          <div className="mx-auto mt-4">
            <div className={`mb-2.5 pl-3 ${styles.Mobileheader} relative`}>
              <IconButton edge="start" color="inherit">
                <ChevronLeftIcon className="text-3xl" />
              </IconButton>
              <div className="flex">
                <div className="mr-1">
                  <Avatar
                    src={itemData[0].img[0]}
                    className={`${styles.userProfileImg}`}
                  />
                </div>
                <div className="m-auto">
                  <p className={`fs-15 font-medium oneLine`}>
                    {"The Fancy Label"}
                  </p>
                </div>
              </div>
              <div className="absolute right-2">
                <MSButton
                  size="small"
                  // color="msSecondaryBgColor"
                  text="Following"
                  className="rounded-2xl px-3.5 h-7 fs-10 bgPirple"
                />
                <IconButton aria-label="settings" className="h-7">
                  <BottomDrawer
                    buttonName={<MoreVertOutlinedIcon />}
                    tabsAndPathData={settingdatad}
                    showIcon={false}
                  />
                </IconButton>
              </div>
            </div>
            <div className="relative px-2">
              <Swiper className="z-0 px-2">
                {itemData[0].img?.map((y: string) => (
                  <SwiperSlide key={y}>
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
                        alt={itemData.title}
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

                      <div
                        className={`${styles.bottomtoplefts}`}
                        style={{
                          position: "absolute",
                          bottom: "2%",
                          left: "85%",
                        }}
                      >
                        <FavoriteBorderOutlinedIcon className="text-white mb-2 text-3xl" />
                        <img
                          src={commentIcon.src}
                          alt="comment"
                          width="30px"
                          onClick={() => setCommentModalOpen(true)}
                        />
                        {commentModalOpen && <CommentModal />}
                        <Share
                          path={POST_DETAIL}
                          shareButtons={
                            <img
                              src={shareIcon.src}
                              alt="share"
                              width="30px"
                              className="mt-2"
                            />
                          }
                        />
                      </div>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
              <div className="absolute inset-0 flex items-center justify-between p-4">
                <button className="bg-white p-2 rounded-full">
                  <ChevronLeftIcon className="text-black" />
                </button>
                <button className="bg-white p-2 rounded-full"></button>
              </div>
            </div>
            <div className="px-3 py-2 space-y-4">
              <div className="flex items-center justify-between">
                <p className="text-gray-600 mx-4">
                  {/* Hair growth rollrMan Matters Derma Roller for Hair Growth,
                  Beard Growth | 0.5mm Titanium 540 Micro Needles (50 g)
                  Material: Plastic Net Quantity (N): 1 Sizes: Free Size (Length
                  Size: 5 cm) Country of Origin: India */}
                  {postData?.getPost?.caption}
                  <a className="text-blue-600" href="#">
                    See less...
                  </a>
                </p>
              </div>
              <MSButton
                text="Shop Now"
                className="bgPirple w-full rounded-full fs-17"
              />
            </div>
          </div>
        </div>
      )}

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
          <MSButton text="Add To Cart" className="w-full bgRedMaroon" />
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
            <h3 className="font-bold text-lg">Floral Maxi Dress</h3>{" "}
            <p className="text-xs text-gray-500">
              Elegant and comfortable
            </p>{" "}
            <h4 className="font-semibold text-md md:text-lg">$59.99</h4>{" "}
          </div>
          <MSButton text="Add To Cart" className="w-full bgRedMaroon" />
        </div>
      </main>

      <div className="mt-20">
        <div className={`${styles.centerContainer}`}>
          <img
            src={itemData[0].img[0]}
            alt="Profile-picture"
            width="85px"
            className="rounded-3xl mt-2 mx-auto"
          />
        </div>
        <div className={styles.container}>
          <div className={styles.hrLines}>
            <h4 className={`${styles.hrLines}`}>
              <p className={`${styles.text} fs-24`}>More From</p>
            </h4>
          </div>
          <p className={`${styles.subtitle} fs-40`}>{"abdul"}</p>
        </div>
      </div>

      <Swipers imagesList={itemData} />
      {/* <PostCard imagesList={itemData} /> */}
      <div>
        <h4
          className={`text-center ${styles.hrLines}`}
          style={{ marginBottom: "0px !important" }}
        >
          <p className={`${styles.text} fs-24`}>Similar</p>
        </h4>
      </div>
      <Swipers imagesList={itemData} />
      {/* <PostCard imagesList={itemData} /> */}
    </div>
  );
}
