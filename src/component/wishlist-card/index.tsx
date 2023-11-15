import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import { Box, CardActionArea, Grid } from "@mui/material";
import DeleteIcon from '@mui/icons-material/Delete';
import style from './style.module.css'
import { MSButton } from "../button";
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
        wishlistImg = 'shopygram',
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
            <Card
                className={style.pageWidth}
            >
                <CardActionArea onClick={wishlistNavigate}>
                    <CardMedia
                        className={style.imageAlignment}
                        component="img"
                        src={wishlistImg}
                        alt="shopygram"
                    />
                    <CardContent className="text-xs p-2 leading-snug">
                        <strong>{name}</strong>
                        <p className="text-xs">
                            {description}
                        </p>
                        <span className="text-xs">
                            <span>
                                <strong>
                                    &#8377;{sellingPrice}
                                </strong>
                            </span>
                            &nbsp;
                            <span>
                                <s>&#8377;{pricingMRP}</s>
                            </span>
                            &nbsp;
                            <span className="text-[#FF0000]">
                                &#8377;{finalDiscount}<span>&#37; {discountStatus}</span>
                            </span>
                        </span>
                    </CardContent>
                </CardActionArea>
                <div className="pt-0 m-1">
                    <Box sx={{ flexGrow: 1 }}>
                        <Grid container >
                            <Grid item xs={2} className="rounded border border-gray-300 h-9 text-center">
                                <button
                                    className="mt-0.5"
                                    onClick={removeToWishlist}
                                >
                                    {<DeleteIcon />}
                                </button>
                            </Grid>
                            <Grid item xs={9.9} className="ml-1">
                                <MSButton
                                    onClick={moveToBag}
                                    size="medium"
                                    className="w-full"
                                    text={buttonName}
                                />
                            </Grid>
                        </Grid>
                    </Box>
                </div>
            </Card>
        </>
    );
}