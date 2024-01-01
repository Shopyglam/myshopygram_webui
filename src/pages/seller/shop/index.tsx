// Import statements...
import React, { useState, useEffect } from "react";
import Avatar from "@mui/material/Avatar";
import CameraAltIcon from "@mui/icons-material/CameraAlt";
import style from "./style.module.css";
import MasonryImageList from "../../../component/post-cards";
import Chip from "@mui/material/Chip";
import Stack from "@mui/material/Stack";
import { Box, Button, DialogProps, Grid, IconButton } from "@mui/material";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import { MSButton } from "../../../component/button";
import dynamic from "next/dynamic";
import styles from "../../home.module.css";
import FilterAltIcon from "@mui/icons-material/FilterAlt";
import { DynamicFabButton } from "../../../component/fabButton";
import { ResellerCard } from "../../../component/reseller-card";
import cardStyle from "../../myaccount/wishlist/style.module.css";
import Searchs from "../../../component/search";
import CategoryList from "../../../component/category";
import FilterPage from "./filter";
import CollectionList from "../../../component/collection";

const ManageProductCard = dynamic(
  () => import("../../../component/manageProductCard"),
  { ssr: false }
);

const Shoppage: React.FC = () => {
  let datas = [
    {
      sellerImageUrl:
       [ "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/111_16983895536557_shopygram_image.webp",
       ],
      sellerName: "collection1",
      count: 1,
    },
    {
      sellerImageUrl:
       [ "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/111_16983895536557_shopygram_image.webp"],
      sellerName: "collection2",
      count: 2,
    },
    {
      sellerImageUrl:
       [ "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/111_16983895536557_shopygram_image.webp"],
      sellerName: "collection3",
      count: 3,
    },
    {
      sellerImageUrl:
       [ "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/111_16983895536557_shopygram_image.webp"],
      sellerName: "Legging",
      count: 4,
    },
    {
      sellerImageUrl:
       [ "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/111_16983895536557_shopygram_image.webp"],
      sellerName: "Maternity",
      count: 5,
    },
    {
      sellerImageUrl:
       [ "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/111_16983895536557_shopygram_image.webp"],
      sellerName: "Sarees",
      count: 6,
    },
    {
      sellerImageUrl:
       [ "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/111_16983895536557_shopygram_image.webp"],
      sellerName: "Winter Wear",
      count: 7,
    },
    {
      sellerImageUrl:
       [ "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/111_16983895536557_shopygram_image.webp"],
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

  const [buttonType, setButtonType] = useState("Follow");

  const handleButtonTypeChange = () => {
    // Toggle between "Follow" and "Unfollow"
    setButtonType((prevType) =>
      prevType === "Follow" ? "Unfollow" : "Follow"
    );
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
      <Grid container spacing={2}>
        <Grid item xs={9}>
          <div className="bg-blue-100 p-1 mt-1">
            <div >
              <Box sx={{ flexGrow: 1 }}>
                <Grid container spacing={2}>
                  <Grid item xs={0.5}>
                    <IconButton
                      className={style.backbutton}
                      color="inherit"
                      onClick={goBack}
                    >
                      <ChevronLeftIcon />
                    </IconButton>
                  </Grid>
                  <Grid item xs={2}>
                    <Avatar
                      className={style.avatar}
                      src="https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/29_16959067555671_shopygram_image.jpeg"
                    >
                      <CameraAltIcon />
                    </Avatar>
                  </Grid>

                  <Grid item xs={3.5} className="m-4">
                    <Grid>
                      <strong className="m-auto">{"Muzammil Darbar"}</strong>
                    </Grid>
                    <Grid>
                      <strong>@</strong>Khuzaima_Darbar
                    </Grid>
                  </Grid>
                  <Grid item xs={3} className="m-4">
                    <MSButton
                      className={
                        buttonType === "Follow"
                          ? styles.active
                          : styles.inactive
                      }
                      color="msSecondaryBgColor"
                      text={buttonType}
                      onClick={handleButtonTypeChange}
                    />
                  </Grid>
                </Grid>
              </Box>
              <Grid container spacing={1}>
                <Grid item xs={6.5}>
                  <p className="text-sm">
                    Fashionshop is a jeans manufacturer based in Mumbai allowing
                    distribution chennel in pan india
                  </p>
                </Grid>
                <Grid item xs={5.5}>
                  <div >
                    <Grid container>
                      <Grid item xs={4} onClick={gotToProductList}>
                        {"105"} <br />
                        <strong>Products</strong>
                      </Grid>
                      <Grid item xs={3} onClick={gotToPostList}>
                        {"102"} <br />
                        <strong>Post</strong>
                      </Grid>
                      <Grid item xs={3} onClick={gotToFollowers}>
                        {"98"} <br />
                        <strong>Followers</strong>
                      </Grid>
                    </Grid>
                  </div>
                </Grid>
              </Grid>

              <p className="text-sm">
                Followed by: <strong>@Adidas</strong> and <strong>4 more</strong>
              </p>
            </div>
          </div>

            {/* <div>
          <Stack direction="row" spacing={1}>
            <Chip
              label="+ New Group"
              variant="outlined"
              onDelete={handleDelete}
            />
            <ScrollDialogg buttonLabel="+ New Group" />
          </Stack>
        </div> */}
          <div>
            <CollectionList collectiondata={datas} />
          </div>
          <div className="  p-1 m-1  bg-gray-200">
            <Grid container spacing={2}>
              <Grid item xs={2}>
                <p className="font-bold mt-2">My Product</p>
              </Grid>
              <Grid item xs={8.5}>
                <Searchs
                  text="Search..."
                  size="xs"
                  className="w-full rounded-full bg-white "
                />
              </Grid>
              <Grid item xs={1.5}>
                <p
                  className="float-right font-bold text-blue-500 mt-2"
                  onClick={productPage}
                >
                  See all
                </p>
              </Grid>
            </Grid>
          </div>

          <div className={style.cardContainer}>
            <ResellerCard isProductHandle="Add " postButton="Post" />
            <ResellerCard isProductHandle="Add " postButton="Post" />
            <ResellerCard isProductHandle="Add" postButton="Post" />
            <ResellerCard isProductHandle="Add" postButton="Post" />
            {/* <FloatingButton /> */}
          </div>
          <div>
          <div className="  p-1 mt-2  bg-gray-200">
            <Grid container spacing={2}>
              <Grid item xs={2}>
                <p className="font-bold mt-2">My Post</p>
              </Grid>
              <Grid item xs={8.5}>
                <Searchs
                  text="Search..."
                  size="xs"
                  className="w-full rounded-full bg-white "
                />
              </Grid>
              <Grid item xs={1.5}>
                <p
                  className="float-right font-bold text-blue-500 mt-2"
                  onClick={productPage}
                >
                  See all
                </p>
              </Grid>
            </Grid>
          </div>
            <div>
              <MasonryImageList imagesList={itemData} />
            </div>
          </div>

          {/* <div className="w-full">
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
      </div> */}
          <br />

          {/* {postType === "Product" && (
        <div className={style.cardContainer}>
          <ResellerCard />
          <ResellerCard isProductHandle="Add to my Shop" postButton="Post" />
          <ResellerCard isProductHandle="Add to my Shop" postButton="Post" />
          <ResellerCard isProductHandle="Add to my Shop" postButton="Post" />
          <ResellerCard isProductHandle="Add to my Shop" postButton="Post" />
        </div>
      )}
      {postType === "Post" && (
        <div className={style.cardContainer}>
          <ResellerCard />
          <ResellerCard
            reSellerImg="https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/27_16958194152133_shopygram_image.jpg"
            isProductHandle="Add to my Shop"
            postButton="Post"
          />
          <ResellerCard
            reSellerImg="https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/27_16958194152133_shopygram_image.jpg"
            isProductHandle="Add to my Shop"
            postButton="Post"
          />
          <ResellerCard
            reSellerImg="https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/27_16958194152133_shopygram_image.jpg"
            isProductHandle="Add to my Shop"
            postButton="Post"
          />
          <ResellerCard
            reSellerImg="https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/27_16958194152133_shopygram_image.jpg"
            isProductHandle="Add to my Shop"
            postButton="Post"
          />
        </div>
      )}
      <FloatingButton /> */}
        </Grid>
        <Grid item xs={3}>
          <FilterPage />
        </Grid>
      </Grid>
    </>
  );
};

export default Shoppage;
