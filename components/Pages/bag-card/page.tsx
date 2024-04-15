"use client";
import React, { useState } from "react";
import Card from "@mui/material/Card";
import Grid from "@mui/material/Grid";
import Box from "@mui/material/Box";
import styles from "./style.module.css";
import trashIcons from "../../../public/icons/trash-2.png";
import wishlisticon from "../../../public/icons/Whislist_1.png";
import locationicon from "../../../public/icons/Address vector.png";
import OrderDetailsCard from "../../Shared/order-details-card/page";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";
import { useRouter } from "next/navigation";
import OrderDialog from "./size";

interface DynamicUserOrderProps {
  orderStatus?: number;
  orderImg?: string;
  brandName?: string;
  description?: string;
  size?: string;
  quantity?: string;
  MRP?: string;
  sellingPrice?: string;
  discount?: string;
  saveValue?: string;
  soldName?: string;
  deliveryDate?: string;
  manageOrder?: string;
  onCardClick?: () => void;
  onTrackOrderClick?: () => void;
  deleteIcon: React.ReactNode;
  wishlistIcon: React.ReactNode;
  locationIcon: React.ReactNode;
}

export default function BagCard({
  orderImg = "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/27_16977812647514_shopygram_image.webp",
  deleteIcon = trashIcons.src,
  brandName = "Order",
  description = "The Good Product",
  // size = "XL",
  // quantity = "10",
  MRP = "1896",
  sellingPrice = "1896",
  discount = "00",
  saveValue = "0000",
  soldName = "shopyglam",
  deliveryDate = "01 jan 2024",
  manageOrder = "Move to Wishlist",
  onCardClick = () => { },
  onTrackOrderClick = () => { },
  wishlistIcon = wishlisticon.src,
  locationIcon = locationicon.src,
}) {
  const router = useRouter();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [size, setSize] = useState("30"); // Set default size to "30"
  const [quantity, setQuantity] = useState("1");

  const handleOpenDialog = () => {
    setDialogOpen(true);
  };

  const handleCloseDialog = () => {
    setDialogOpen(false);
  };

  const handleQuantityIncrease = () => {
    setQuantity((prevQuantity) => String(parseInt(prevQuantity) + 1));
  };

  const handleQuantityDecrease = () => {
    if (parseInt(quantity) > 1) {
      setQuantity((prevQuantity) => String(parseInt(prevQuantity) - 1));
    }
  };
  return (
    <>
      {/* <Grid className="inline-flex w-full mt-4"  > */}
      <div className={`${styles.container}`}>
        <div className={`${styles.item1}`}>
          <Card className={`fs-14 msCardBgColor ${styles.CardBorder}`}>
            <div className="p-3" onClick={onCardClick}>
              <Box sx={{ flexGrow: 1 }}>
                <Grid container spacing={2}>
                  <Grid item xs={2} className={styles.imgBox}>
                    <img
                      src={orderImg}
                      alt="shopyglam"
                      className={styles.orderImage}
                    />
                  </Grid>
                  <Grid item xs={10}>
                    <div>
                      <Grid item xs>
                        <p className="my-2 cursor-pointer">
                          <span className="float-right">
                            <img
                              src={deleteIcon}
                              alt="delete"
                              width="25px"
                              height="25px"
                            />
                          </span>
                        </p>
                        {/* <p className="my-1 font-bold">{brandName}</p> */}
                        <p className="my-2">
                          <span className="text-xs">
                            <span>
                              <span className="fs-18 font-medium">
                                &#8377;{MRP}
                              </span>
                            </span>
                            &nbsp;&nbsp;&nbsp;
                            <span>
                              <s>&#8377;{sellingPrice}</s>
                            </span>
                            &nbsp;&nbsp;&nbsp;
                            <span className="textDarkRed">
                              &#8377;{discount}
                              <span>&#37; off</span>
                            </span>
                          </span>
                        </p>
                        <p className="my-2 font-medium">{description}</p>
                        <div className="flex">
                          <p className="my-2" onClick={handleOpenDialog}>
                            <span className={`${styles.SizeBorder} cursor-pointer`}>
                              Size {size} <KeyboardArrowDownIcon />
                            </span>
                          </p>
                          <p className="my-2" onClick={handleOpenDialog}>
                            <span className={`${styles.SizeBorder} ml-2 cursor-pointer`}>
                              Qty {quantity} <KeyboardArrowDownIcon />
                            </span>
                          </p>
                        </div>

                        <OrderDialog
                          open={dialogOpen}
                          onClose={handleCloseDialog}
                          size={size}
                          quantity={quantity}
                          onSizeSelect={(selectedSize) => setSize(selectedSize)}
                          onQuantityIncrease={handleQuantityIncrease}
                          onQuantityDecrease={handleQuantityDecrease}
                        />

                        {/* <p className="my-1">
                          <span className="text-xs">
                            <span>
                              <strong>&#8377;{MRP}</strong>
                            </span>
                            &nbsp;&nbsp;&nbsp;
                            <span>
                              <s>&#8377;{sellingPrice}</s>
                            </span>
                            &nbsp;&nbsp;&nbsp;
                            <span className="text-[#FF0000]">
                              &#8377;{discount}
                              <span>&#37; off</span>
                            </span>
                          </span>
                        </p> */}
                        <p className="my-2 fs-12">
                          You save{" "}
                          <span className="textDarkRed"> {saveValue}</span>{" "}
                        </p>
                        <p className="my-2 fs-12">
                          <span className="font-semibold">Sold by </span>:{" "}
                          {soldName}
                        </p>
                      </Grid>
                    </div>
                  </Grid>
                </Grid>
              </Box>
            </div>
            <div className={`${styles.subEvents} cursor-pointer`}>
              <Box sx={{ flexGrow: 1 }}>
                <Grid container className="m-auto">
                  <Grid
                    item
                    xs={7.5}
                    className="p-0 border-r-2 border-gray-400"
                  >
                    {/* <p className="cursor-pointer">
                  Estimated Delivery by : {deliveryDate}
                </p> */}
                    <div
                      className={styles.card_footer}
                      onClick={() => {
                        router.push("myaccount/address/list");
                      }}
                    >
                      <img
                        src={locationIcon}
                        alt=""
                        className={`${styles.imageStyle}`}
                      />
                      <span className="ml-2">Select Delivery Address</span>
                    </div>
                  </Grid>
                  <Grid
                    item
                    xs={4.5}
                    className="p-0"
                    onClick={onTrackOrderClick}
                  >
                    <div className={styles.card_footer}>
                      <img
                        src={wishlistIcon}
                        alt=""
                        className={`${styles.imageStyle}`}
                      />
                      <span className={`${styles.subEventsLayout} ml-2`}>
                        {manageOrder}
                      </span>
                    </div>
                  </Grid>
                </Grid>
              </Box>
            </div>
          </Card>
        </div>
        <div className={`${styles.item2}`}>
          <OrderDetailsCard />
        </div>
      </div>
      {/* </Grid> */}
    </>
  );
}
