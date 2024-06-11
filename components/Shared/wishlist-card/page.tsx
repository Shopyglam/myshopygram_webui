"use client";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import { Box, CardActionArea, Grid, Skeleton } from "@mui/material";
import style from "./style.module.css";
import { MSButton } from "../button/page";
import deleteIcon from "../../../public/icons/deleteIcon.svg";
import wishlistIcon from "../../../public/icons/wishlistWhite.svg";

interface DynamicWishlistProps {
  wishlistImg?: string;
  name?: string;
  description?: string;
  sellingPrice?: string;
  pricingMRP?: string;
  finalDiscount?: string;
  discountStatus?: string;
  buttonName?: string;
  iconName?: {};
  onClick?: () => void;
  loading?: boolean;
}

const wishlistNavigate = () => {};
const moveToBag = () => {};
const removeToWishlist = () => {};

export const WishlistCard: React.FC<DynamicWishlistProps> = ({
  wishlistImg = "shopyglam",
  name = "Wishlist",
  description = "The Good Product",
  sellingPrice = "1000",
  pricingMRP = "2000",
  finalDiscount = "50",
  discountStatus = "off",
  buttonName = "Button",
  iconName = "DeleteIcon",
  onClick = () => {},
  loading = false,
}) => {
  return (
    <>
      <div>
        <CardActionArea onClick={wishlistNavigate}>
          {loading ? (
            <Skeleton variant="rectangular" width="100%" height={140} />
          ) : (
            <CardMedia
              className={style.imageAlignment}
              component="img"
              src={wishlistImg}
              alt="shopyglam"
            />
          )}
          <CardContent className="text-xs p-2 leading-snug">
            {loading ? (
              <>
                <Skeleton width="60%" />
                <Skeleton width="40%" />
                <Skeleton width="80%" />
              </>
            ) : (
              <span className="text-xs">
                <span className="fs-20 font-medium">&#8377;{sellingPrice}</span>
                &nbsp;&nbsp;
                <span className="fs-13">
                  <s>&#8377;{pricingMRP}</s>
                </span>
                &nbsp;&nbsp;
                <span className="textDarkRed fs-13">
                  &#8377;{finalDiscount}
                  <span>&#37; {discountStatus}</span>
                </span>
              </span>
            )}
            {!loading && <p className="fs-13 font-medium">{description}</p>}
          </CardContent>
        </CardActionArea>
        <div className="pt-0 m-1 flex">
          <div className="rounded border flex justify-center border-gray-500 h-8 w-9 text-center mr-3">
            {loading ? (
              <Skeleton variant="circular" width={24} height={24} />
            ) : (
              <button onClick={removeToWishlist}>
                <img
                  src={deleteIcon.src}
                  alt="delete"
                  className={`${style.iconLayout} h-4`}
                />
              </button>
            )}
          </div>
          {loading ? (
            <Skeleton variant="rectangular" width="100%" height={32} />
          ) : (
            <MSButton
              onClick={moveToBag}
              size="medium"
              className="w-full min-w-max p-2 h-8 font-semibold fs-16"
              color="bgRedMaroon"
              text={buttonName}
              startIcon={<img src={wishlistIcon.src} alt="" />}
            />
          )}
        </div>
      </div>
    </>
  );
};
