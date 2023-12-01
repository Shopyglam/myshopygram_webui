// Import statements...
import React, { useState, useEffect } from "react";
import Avatar from "@mui/material/Avatar";
import CameraAltIcon from "@mui/icons-material/CameraAlt";
import style from "./style.module.css";
import Chip from "@mui/material/Chip";
import Stack from "@mui/material/Stack";
import { Box, Button, DialogProps, Grid, IconButton } from "@mui/material";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import { MSButton } from "../../../component/button";
import dynamic from "next/dynamic";
import { WishlistCard } from "../../../component/wishlist-card";
import styles from "../../home.module.css";
import FilterAltIcon from "@mui/icons-material/FilterAlt";
import { DynamicFabButton } from "../../../component/fabButton";
import { ScrollDialogg } from "../../../component/group-dialog";
import { ResellerCard } from "../../../component/reseller-card";
import cardStyle from "../../myaccount/wishlist/style.module.css";

const ManageProductCard = dynamic(
  () => import("../../../component/manageProductCard"),
  { ssr: false }
);

const Shoppage: React.FC = () => {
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

  const postTypesList = ["Product", "Post"];
  const [postType, setPostType] = useState("Product");

  const handlePostTypeChange = (newValue: string) => {
    setPostType(newValue);
  };

  const buttontab = ["Follow", "Message"];
  const [buttonType, setButtonType] = useState("Follow");

  const handleButtonTypeChange = (newValue: string) => {
    setButtonType(newValue);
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
      // Handle the click action, e.g., open the component
      console.log("Button clicked!");
      // Add logic to open the component here
    };

    return (
      isVisible && (
        <div className="fabStyle" onClick={handleClick}>
          {/* You can customize the icon or content of the button */}
          <DynamicFabButton iconName={<FilterAltIcon />} />
        </div>
      )
    );
  };

  return (
    <>
      <div className="m-2">
        <Box sx={{ flexGrow: 2 }}>
          <Grid container>
            <Grid item xs={0.25}>
              <IconButton
                className={style.backbutton}
                color="inherit"
                onClick={goBack}
              >
                <ChevronLeftIcon />
              </IconButton>
            </Grid>
            <Grid item xs={3}>
              <Avatar className={style.avatar} src="/broken-image.jpg">
                <CameraAltIcon />
              </Avatar>
            </Grid>
            <Grid item xs={8.75}>
              <Grid container spacing={1}>
                <Grid item xs={4}>
                  <strong className="m-auto">{"Muzammil Darbar"}</strong>
                </Grid>
                {buttontab.map((type) => (
                  <Grid item xs={4} key={type}>
                    <MSButton
                      className={
                        buttonType === type ? styles.active : styles.inactive
                      }
                      color="msSecondaryBgColor"
                      text={type}
                      onClick={() => handleButtonTypeChange(type)}
                    />
                  </Grid>
                ))}
              </Grid>
              <div className={style.mediaq}>
                <Grid container>
                  <Grid item xs={4} onClick={gotToProductList}>
                    {"105"} <br />
                    <strong>Products</strong>
                  </Grid>
                  <Grid item xs={4} onClick={gotToPostList}>
                    {"102"} <br />
                    <strong>Post</strong>
                  </Grid>
                  <Grid item xs={4} onClick={gotToFollowers}>
                    {"98"} <br />
                    <strong>Followers</strong>
                  </Grid>
                </Grid>
              </div>
              <Grid>@Khuzaima_Darbar</Grid>
              <Grid>ee</Grid>
              <Grid>
                Followed by: <strong>@Adidas</strong> and 4 more
              </Grid>
            </Grid>
          </Grid>
        </Box>
      </div>
      <br />
      <Stack direction="row" spacing={1}>
        {/* <Button onClick={handleClickOpen('paper')}> */}
        <Chip label="+ New Group" variant="outlined" onDelete={handleDelete} />
        <ScrollDialogg buttonLabel="+ New Group" />
        {/* </Button> */}
      </Stack>
      <br />
      <div className="w-full">
        <Grid container spacing={1}>
          {postTypesList.map((type) => (
            <Grid item xs={6} key={type}>
              <MSButton
                className={postType === type ? styles.active : styles.inactive}
                color="msSecondaryBgColor"
                text={type}
                onClick={() => handlePostTypeChange(type)}
              />
            </Grid>
          ))}
        </Grid>
      </div>

      <br />

      {postType === "Product" && (
        <div className={style.cardContainer}>
          <ResellerCard  />
          <ResellerCard isProductHandle="Add to my Shop" postButton="Post" />
          <ResellerCard isProductHandle="Add to my Shop" postButton="Post" />
          <ResellerCard isProductHandle="Add to my Shop" postButton="Post" />
          <ResellerCard isProductHandle="Add to my Shop" postButton="Post" />
        </div>
      )}
      {postType === "Post" && (
        <div className={style.cardContainer}>
          <ResellerCard  />
          <ResellerCard reSellerImg="https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/27_16958194152133_shopygram_image.jpg"isProductHandle="Add to my Shop" postButton="Post" />
          <ResellerCard reSellerImg="https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/27_16958194152133_shopygram_image.jpg"isProductHandle="Add to my Shop" postButton="Post" />
          <ResellerCard reSellerImg="https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/27_16958194152133_shopygram_image.jpg"isProductHandle="Add to my Shop" postButton="Post" />
          <ResellerCard reSellerImg="https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/27_16958194152133_shopygram_image.jpg"isProductHandle="Add to my Shop" postButton="Post" />
        </div>
      )}
      <FloatingButton />
    </>
  );
};

export default Shoppage;
