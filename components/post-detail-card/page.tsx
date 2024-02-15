"use client"
import Avatar from "@mui/material/Avatar";
import Card from "@mui/material/Card";
import IconButton from "@mui/material/IconButton";
import { BottomDrawer } from "../../components/drawer/page";
import styles from "../../components/post-detail-card/style.module.css";
import MoreVertOutlinedIcon from "@mui/icons-material/MoreVertOutlined";
import { MSButton } from "../../components/button/page";
import Grid from "@mui/material/Grid";
import IconButtons from "../../components/icon-button/page";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import PostCard from "../../components/post-cards/page";
import "swiper/swiper-bundle.css";
import commentIcon from "../../public/icons/icons comment.svg";
import Share from "../../components/share/page";
import { POST_DETAIL } from "../../core/routes";
import { Metadata } from "next";
import shareIcon from "../../public/icons/icons share.svg";
import FavoriteBorderOutlinedIcon from "@mui/icons-material/FavoriteBorderOutlined";
import { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/swiper-bundle.css";
import { useMediaQuery } from '@mui/material';

export const metadata: Metadata = {
  title: "Post Detail page page",
  description: "This is post detail Page",
};

interface settingDatas {
  name: string;
  id: string;
}

interface postDatas {
  img: any;
  id: string;
  title: string;
}

let abcd=true;
export default function PostDetailCard({
  itemData = [],
  settingdatad = [],
}: any) {
  // const isMobile = useMediaQuery({ "query": "(max-width: 767px)" });
  const isMobile = useMediaQuery('(max-width:767px)');

  const setCommentModalOpen = () => {
    console.log("Open Modal");
  };
  return (
    <div className="mb-10">
      {!isMobile ? (
      <div className="mt-4">
        <Grid container spacing={2} className="mb-2">
          {/* Left Section */}
          <Grid item xs={12} sm={7.5} md={7.5} lg={7.5} xl={7.5} className="flex">
            <Grid item xs={12} sm={6} md={6} lg={6} xl={6} className="pr-4">
              {/* Image with icons */}
              <div style={{ position: "relative" }}>
                {/* Main image */}
                <img
                  src={itemData[0].img[0]}
                  alt=""
                  className="rounded-lg"
                  style={{ width: "100%", height: "585px", maxWidth: "100%" }}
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
                    // onClick={() => setCommentModalOpen()}
                  />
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
            <Grid item xs={12} sm={6} md={6} lg={6} xl={6} container justifyContent="flex-start" spacing={1}>
              {itemData[0].img.map((x: any, index: number) => (
                <Grid item xs={6} key={index} justifyContent="flex-start">
                  <img
                    src={x}
                    alt=""
                    className="rounded-lg"
                    style={{
                      width: "100%",
                      height: "290px",
                    }}
                  />
                </Grid>
              ))}
            </Grid>
          </Grid>

          {/* Right Section */}
          <Grid item xs={12} sm={4.5} md={4.5} lg={4.5} xl={4.5} className="px-4">
            {/* Card with header */}
            <Card className={`mb-2.5 pl-3 ${styles.header} relative`}>
              <IconButton edge="start" color="inherit">
                <ChevronLeftIcon className="text-3xl" />
              </IconButton>
              <div className="flex">
                <div className="mr-1">
                  <Avatar src={itemData[0].img[0]} className={`${styles.userProfileImg}`} />
                </div>
                <div className="m-auto">
                  <p className={`fs-18 font-medium oneLine`}>{"The Fancy Label"}</p>
                </div>
              </div>
              <div className=" absolute right-2">
                <MSButton
                  size="small"
                  color="msSecondaryBgColor"
                  text="Following"
                  className="rounded-2xl px-3.5 h-7 fs-12 "
                />
                <IconButton
                  aria-label="settings"
                  className="h-7"
                >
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
              <h1 className="font-bold mb-3 fs-20">JENNI KAYNE</h1>
              <p className="text-justify fs-16">
                {/* Description text */}
                Material: 100% cotton for softness and breathability Fisherman
                knit pattern for a classic, rugged look Versatile crew neckline
                and relaxed fit for easy layering Ribbed cuffs and hem for a
                secure and comfortable fit Timeless design suitable for various
                occasions
              </p>
              {/* Price */}
              <h3 className={`font-normal mt-3 fs-32 ${styles.productPrice}` }>Price: ₹709</h3>
            </div>

            {/* Shop Now button */}
            <MSButton
              color="msSecondaryBgColor"
              text="Shop Now"
              className={`rounded-full  ${styles.btn_wid} fs-18`}
            />
          </Grid>
        </Grid>
      </div>
       ) : (
        <div className=" mx-auto">
        <div className={`mb-2.5 pl-3 ${styles.Mobileheader} relative`}>
              <IconButton edge="start" color="inherit">
                <ChevronLeftIcon className="text-3xl" />
              </IconButton>
              <div className="flex">
                <div className="mr-1">
                  <Avatar src={itemData[0].img[0]} className={`${styles.userProfileImg}`} />
                </div>
                <div className="m-auto">
                  <p className={`fs-18 font-medium oneLine`}>{"The Fancy Label"}</p>
                </div>
              </div>
              <div className=" absolute right-2">
                <MSButton
                  size="small"
                  color="msSecondaryBgColor"
                  text="Following"
                  className="rounded-2xl px-3.5 h-7 fs-12 "
                />
                <IconButton
                  aria-label="settings"
                  className="h-7"
                >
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
                  </div>
                </SwiperSlide>
              ))}
       </Swiper>
        <div className="absolute inset-0 flex items-center justify-between p-4">
          <button className="bg-white p-2 rounded-full">
            <ChevronLeftIcon className="text-black" />
          </button>
          <button className="bg-white p-2 rounded-full">
            {/* <ChevronRightIcon className="text-black" /> */}
          </button>
        </div>
      </div>
      <div className="px-3 py-2 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex space-x-2">
            {/* <HeartIcon className="text-black" /> */}
            {/* <ShareIcon className="text-black" /> */}
          </div>
          {/* <span className="text-xs">5,202,036,302</span>
        </div>
        <div className="space-y-2">
          <h2 className="text-lg font-semibold">₹ 158</h2> */}
          <p className="text-gray-600">
            Hair growth rollrMan Matters Derma Roller for Hair Growth, Beard Growth | 0.5mm Titanium 540 Micro Needles
            (50 g) Material: Plastic Net Quantity (N): 1 Sizes: Free Size (Length Size: 5 cm) Country of Origin: India
            <a className="text-blue-600" href="#">
              See less...
            </a>
          </p>
        </div>
        {/* <Button className="w-full">Shop Now</Button> */}
        <MSButton text="Shop Now" className="msSecondaryBgColor w-full rounded-full"/>
      </div>
    </div>
       )}
      <div className="mt-20">
        <div className={`${styles.centerContainer}`}>
          <img
            src={itemData[0].img[0]}
            alt="Profile-picture"
            width="106px"
            className="rounded-3xl mt-2 mx-auto"
          />
        </div>
        <div className={styles.container}>
          <div className={styles.hrLines}>
            <h4 className={`${styles.hrLines}`}>
              <p className={`${styles.text}`}>More From</p>
            </h4>
          </div>
          <p className={`${styles.subtitle}`}>{"abdul"}</p>
        </div>
      </div>
      <PostCard imagesList={itemData} />
      <div>
        <h4
          className={`text-center ${styles.hrLines}`}
          style={{ marginBottom: "0px !important" }}
        >
          <p className={`${styles.text}`}>Similar</p>
        </h4>
      </div>
      <PostCard imagesList={itemData} />
    </div>
  );
}
