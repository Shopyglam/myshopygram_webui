'use client'
import React from "react";
import Card from "@mui/material/Card";
import Grid from "@mui/material/Grid";
import Box from "@mui/material/Box";
import styles from "../../components/bag-card/style.module.css";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import wishlisticon from "../../public/icons/shape (2).svg";
import locationicon from "../../public/icons/Address vector.png";
import DeliveryAddress from "../delivery-address/page";
import OrderDetailsCard from "../order-details-card/page";
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';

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
  deleteIcon = <DeleteOutlineIcon />,
  brandName = "Order",
  description = "The Good Product",
  size = "XL",
  quantity = "10",
  MRP = "1896",
  sellingPrice = "1896",
  discount = "00",
  saveValue = "0000",
  soldName = "Shopygram",
  deliveryDate = "01 jan 2024",
  manageOrder = "Wishlist",
  onCardClick = () => {},
  onTrackOrderClick = () => {},
  wishlistIcon = wishlisticon.src,
  locationIcon = locationicon.src,
}) {
  return (
    <>
      <Grid className="inline-flex w-full mt-4">
        <Grid xs={7}>
          <Card className="fs-14 msCardBgColor">
            <div className="p-3" onClick={onCardClick}>
              <Box sx={{ flexGrow: 1 }}>
                <Grid container spacing={2}>
                  <Grid item xs={2} className={styles.imgBox}>
                    <img
                      src={orderImg}
                      alt="Shopygram"
                      className={styles.orderImage}
                    />
                  </Grid>
                  <Grid item xs={10}>
                    <div>
                      <Grid item xs>
                        <p className="my-1">
                          <span className="float-right">{deleteIcon}</span>
                        </p>
                        {/* <p className="my-1 font-bold">{brandName}</p> */}
                        <p className="my-1">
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
                        </p>
                        <p className="my-1 font-medium">{description}</p>
                        <p className="my-1">
                          <span className="SizeBorder" style={{border:'0.5px solid gray',padding:'3px'}}>Size {size} <KeyboardArrowDownIcon/> </span>
                          <span className="SizeBorder ml-2 " style={{border:'0.5px solid gray',padding:'3px'}}>Qty {quantity} <KeyboardArrowDownIcon/></span>
                        </p>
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
                        <p className="my-1 fs-12">You save Rs {saveValue}</p>
                        <p className="my-1 fs-12">sold by : {soldName}</p>
                      </Grid>
                    </div>
                  </Grid>
                </Grid>
              </Box>
            </div>
            <div className={styles.subEvents}>
              <Box sx={{ flexGrow: 1 }}>
                <Grid container spacing={2} className="m-auto">
                  <Grid item xs={7.5} className="p-0 border-r-2 border-black">
                    {/* <p className="cursor-pointer">
                  Estimated Delivery by : {deliveryDate}
                </p> */}
                    <div className={styles.card_footer}>
                      <img
                        src={locationIcon}
                        alt=""
                        width="15px"
                        height="15px"
                      />
                      <span>Select Delivery Address</span>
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
                        width="15px"
                        height="15px"
                      />
                      <span className={styles.subEventsLayout}>
                        {manageOrder}
                      </span>
                    </div>
                  </Grid>
                </Grid>
              </Box>
            </div>
          </Card>
        </Grid>
        <Grid xs={3} className="float-right ml-32">
          {/* <DeliveryAddress /> */}
          <OrderDetailsCard />
        </Grid>
      </Grid>
    </>
  );
}
