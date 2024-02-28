'use client';
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import { Box, CardActionArea, Grid } from "@mui/material";
import DeleteIcon from '@mui/icons-material/Delete';
import style from './style.module.css'
import { MSButton } from "../../Shared/button/page";
interface DynamicWishlistProps {
    wishlistImg?: string;
    name?: string
    description?: string
    sellingPrice?: string;
    pricingMRP?: string;
    finalDiscount?: string;
    discountStatus?: string;
    buttonName?: string;
    iconName?: {}
    onClick?: () => void;
}
const wishlistNavigate = () => {
};
const moveToBag = () => {
};
const removeToWishlist = () => {
};
export const WishlistCard: React.FC<DynamicWishlistProps> = (
    {
        wishlistImg = 'https://prod-shopy-assets.s3.ap-south-1.amazonaws.com/products/5_17017249985009_shopygram_image.webp',
        name = 'Wishlist',
        description = 'The Good Product',
        sellingPrice = '1000',
        pricingMRP = '2000',
        finalDiscount = '50',
        discountStatus = 'off',
        buttonName = 'Button',
        iconName = 'DeleteIcon',
        onClick = () => { },
    }) => {
    return (
        <>
            <div>
                <CardActionArea onClick={wishlistNavigate}>
                    <CardMedia
                        className={style.imageAlignment}
                        component="img"
                        src={wishlistImg}
                        alt="shopyglam"
                    />
                    <CardContent className="text-xs p-2 leading-snug">
                    <span className="text-xs">
                                <span className="fs-18 font-medium">
                                    &#8377;{sellingPrice}
                                </span>
                                  &nbsp;&nbsp;
                            <span>
                                <s>&#8377;{pricingMRP}</s>
                            </span>
                            &nbsp;&nbsp;
                            <span className="text-[#FF0000]">
                                &#8377;{finalDiscount}<span>&#37; {discountStatus}</span>
                            </span>
                        </span>
                        {/* <strong>{name}</strong> */}
                        <p className="fs-13">
                            {description}
                        </p>
                    </CardContent>
                </CardActionArea>
                <div className="pt-0 m-1 flex">
                    {/* <Box sx={{ flexGrow: 1 }}> */}
                        {/* <Grid container > */}
                            <div className="rounded border border-gray-300 h-8 text-center mr-3">
                                <button
                                    className="mt-0.5"
                                    onClick={removeToWishlist}
                                >
                                    {<DeleteIcon  className={style.iconLayout}/>}
                                </button>
                            </div>
                            {/* <Grid item xs={9.7} className="ml-1 pl-2"> */}
                                <MSButton
                                    onClick={moveToBag}
                                    size="medium"
                                    className="w-full min-w-max p-2 h-8 rounded-3xl"
                                    color="msSecondaryBgColor"
                                    text={buttonName}
                                />
                            {/* </Grid> */}
                        {/* </Grid> */}
                    {/* </Box> */}
                </div>
            </div>
        </>
    );
}