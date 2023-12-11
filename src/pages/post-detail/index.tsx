import Avatar from "@mui/material/Avatar";
import Card from "@mui/material/Card";
import CardHeader from "@mui/material/CardHeader";
import IconButton from "@mui/material/IconButton";
import React, { useState } from "react";
import { BottomDrawer } from "../../component/drawer";
import styles from "../../pages/post-detail/style.module.css";
import MoreVertOutlinedIcon from "@mui/icons-material/MoreVertOutlined";
import { MSButton } from "../../component/button";
import Grid from "@mui/material/Grid";
import IconButtons from "../../component/icon-button";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import PostCard from "../../component/post-cards";
import { Swiper, SwiperSlide } from "swiper/react";
import FavoriteBorderOutlinedIcon from "@mui/icons-material/FavoriteBorderOutlined";
import "swiper/swiper-bundle.css";
import commentIcon from "../../public/icons/icons comment.svg";
import shareIcon from "../../public/icons/icons share.svg";
import Share from "../../component/share";
import { POST_DETAIL } from "../../core/routes";

export default function PostDetail() {
  let datad = [
    {
      name: "Hide Post",
      id: "1",
    },
    { name: "Turn of notification for newShirt", id: "2" },
    { name: "Report Post", id: "3" },

    { name: "Cancle", id: "4" },
  ];
  const itemData = [
    {
      img: [
        "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/111_16983895541870_shopygram_image.webp",
        "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/111_16983895541870_shopygram_image.webp",
        "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/111_16983895541870_shopygram_image.webp",
        "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/111_16983895541870_shopygram_image.webp",
      ],
      title: "Storage",
      id: 1,
    },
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
        "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/27_16977812633199_shopygram_image.webp",
        "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/27_16977812633199_shopygram_image.webp",
      ],
      title: "Storage",
      id: 1,
    },
    {
      img: [
        "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/27_16977812633199_shopygram_image.webp",
        "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/27_16977812633199_shopygram_image.webp",
      ],
      title: "Storage",
      id: 1,
    },
    {
      img: [
        "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/27_16977812633199_shopygram_image.webp",
        "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/27_16977812633199_shopygram_image.webp",
      ],
      title: "Storage",
      id: 1,
    },
  ];
  const setCommentModalOpen = () => {
    console.log("Open Modal");
  };

  return (
    <div className="mb-10">
      <Card className="shadow-none">
        <Grid container spacing={1}>
          <Grid item xs={1}>
            <IconButtons
              iconName={<ChevronLeftIcon className="text-3xl mt-2" />}
            />
          </Grid>
          <Grid item xs={11}>
            <CardHeader
              className={styles.profileCard}
              avatar={
                <div>
                  <Avatar className="inline-block m-0">
                    <img
                      src={`https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/73_16971924695441_shopygram_image.webp`}
                      alt="profile"
                    />
                  </Avatar>
                </div>
              }
              action={
                <div>
                  <MSButton
                    color="msSecondaryBgColor"
                    text="Following"
                    className="rounded-full"
                  />
                  <IconButton aria-label="settings" className="mr-1">
                    <BottomDrawer
                      buttonName={<MoreVertOutlinedIcon />}
                      tabsAndPathData={datad}
                      showIcon={false}
                    />
                  </IconButton>
                </div>
              }
            />
          </Grid>
        </Grid>
      </Card>
      <Grid
        container
        spacing={1}
        className="mb-4 object-cover aspect-auto w-full h-full"
      >
        <Grid item xs={6} className="position-relative ">
          <div>
            <img src={itemData[0].img[0]} alt="" className=" rounded-lg" />
            <div className={`${styles.bottomtoplefts}`}>
              <FavoriteBorderOutlinedIcon className=" text-white mb-2 text-3xl" />
              <img
                src={commentIcon.src}
                alt="comment"
                width="30px"
                onClick={() => setCommentModalOpen()}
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
        <Grid item xs={6} container justifyContent="flex-start">
          {itemData[0].img.map((x) => (
            <Grid item xs={6} className="px-0.5" key={x}>
              <img src={x} alt="" className=" rounded-lg" />
            </Grid>
          ))}
        </Grid>
      </Grid>
      <MSButton
        color="msSecondaryBgColor"
        text="Shop Now"
        className="w-full rounded-full"
      />
      <div>
        <div className={`${styles.centerContainer}`}>
          <img
            src={itemData[0].img[0]}
            alt="Profile-picture"
            width="50px"
            className="rounded-3xl mt-2 mx-auto"
          />
        </div>
        <div className={styles.container}>
          <div className={styles.hrLines}>
            <h4 className={`${styles.hrLines}`}>
              <p className={`${styles.text} fs-14`}>More From</p>
            </h4>
          </div>
          <p className={`${styles.subtitle} fs-16`}>{"abcde"}</p>
        </div>
      </div>
      <PostCard imagesList={itemData} />
      <div>
        <h4
          className={`text-center ${styles.hrLines}`}
          style={{ marginBottom: "0px!important" }}
        >
          <p className={`${styles.text}`}>Similer</p>
        </h4>
      </div>
      <PostCard imagesList={itemData} />
    </div>
  );
}
