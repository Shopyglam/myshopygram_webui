"use client";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import { Box, CardActionArea, Dialog, Grid } from "@mui/material";
import style from "./style.module.css";
import { MSButton } from "../button/page";
import deleteIcon from "../../../public/icons/deleteIcon.svg";
import wishlistIcon from "../../../public/icons/wishlistWhite.svg";
import { WishlistCard } from "../wishlist-card/page";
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
  isOpen: any;
  onClose: any;
}
const wishlistNavigate = () => {};
const moveToBag = () => {};
const removeToWishlist = () => {};
export const ProductModalCard: React.FC<DynamicWishlistProps> = ({
  wishlistImg = "https://prod-shopy-assets.s3.ap-south-1.amazonaws.com/products/5_17017255072159_shopygram_image.webp",
  name = "Wishlist",
  description = "The Good Product",
  sellingPrice = "1000",
  pricingMRP = "2000",
  finalDiscount = "50",
  discountStatus = "off",
  buttonName = "Button",
  iconName = "DeleteIcon",
  onClick = () => {},
  isOpen,
  onClose,
}) => {
  return (
    <>
      <Dialog open={isOpen} onClose={onClose} fullWidth>
        <div className={style.cardContainer}>
            <div>
                <CardActionArea onClick={onClose}>
                    <CardMedia
                        className={style.imageAlignment}
                        component="img"
                        src={wishlistImg}
                        alt="shopyglam"
                    />
                    <CardContent className="text-xs p-2 leading-snug">
                    <span className="text-xs">
                                <span className="fs-20 font-medium">
                                    &#8377;{sellingPrice}
                                </span>
                                  &nbsp;&nbsp;
                            <span className="fs-13">
                                <s>&#8377;{pricingMRP}</s>
                            </span>
                            &nbsp;&nbsp;
                            <span className="textDarkRed fs-13">
                                &#8377;{finalDiscount}<span>&#37; {discountStatus}</span>
                            </span>
                        </span>
                        <p className="fs-13 font-medium">
                            {description}
                        </p>
                    </CardContent>
                </CardActionArea>
            </div>
        </div>
      </Dialog>
    </>
  );
};
