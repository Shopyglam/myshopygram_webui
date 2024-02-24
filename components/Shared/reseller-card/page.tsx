'use client';
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import { Box, CardActionArea, Grid } from "@mui/material";
import styles from './style.module.css'
import { MSButton } from "../button/page";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import WorkOutlineOutlinedIcon from "@mui/icons-material/WorkOutlineOutlined";
import ReplayOutlinedIcon from "@mui/icons-material/ReplayOutlined";
import PercentOutlinedIcon from "@mui/icons-material/PercentOutlined";
import StarBorderOutlinedIcon from "@mui/icons-material/StarBorderOutlined";

interface DynamicWishlistProps {
    reSellerImg?: string;
    name?: string
    description?: string
    sellingPrice?: string;
    pricingMRP?: string;
    finalDiscount?: string;
    discountStatus?: string;
    isProductHandle?: string;
    postButton?: string;
    totalView?: string;
    totalSold?: string;
    totalReturn?: string;
    totalPlatCommission?: string;
    totalRating?: string;
    onClick?: () => void;
}
const wishlistNavigate = () => { };
const productAddRemove = () => { };
const productPost = () => { };
export const ResellerCard: React.FC<DynamicWishlistProps> = (
    {
        reSellerImg = 'https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/25_16958083446609_shopygram_image.jpg',
        name = 'Reseller-Card',
        description = 'The Good Product',
        sellingPrice = '1000',
        pricingMRP = '2000',
        finalDiscount = '50',
        discountStatus = 'off',
        isProductHandle = 'Button',
        postButton = 'Button',
        totalView = '00',
        totalSold = '00',
        totalReturn = '00',
        totalPlatCommission = '00',
        totalRating = '00',
        onClick = () => { },
    }) => {
    return (
        <>
            <div>
                <Card>
                    <CardActionArea onClick={wishlistNavigate}>
                        <CardMedia
                            className={styles.imageAlignment}
                            component="img"
                            src={reSellerImg}
                            alt="shopyglam"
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
                            <Grid container spacing={1}>
                                <Grid item xs={8}>
                                    <MSButton
                                        onClick={productAddRemove}
                                        size="small"
                                        className="w-full min-w-max rounded-lg"
                                        color="msSecondaryBgColor"
                                        text={isProductHandle}
                                    />
                                </Grid>
                                <Grid item xs={4}>
                                    <MSButton
                                        onClick={productPost}
                                        size="small"
                                        className="w-full min-w-max rounded-lg"
                                        color="msSecondaryBgColor"
                                        text={postButton}
                                    />
                                </Grid>
                            </Grid>
                        </Box>
                    </div>
                    <div className="text-center">
                        <Box sx={{ flexGrow: 1 }}>
                            <Grid container className="m-auto">
                                <Grid item xs={2.4} className="p-0">
                                    <VisibilityOutlinedIcon className="fs-14" />
                                    <br />
                                    <span className={styles.iconValue}>
                                        {totalView}
                                    </span>
                                </Grid>
                                <Grid item xs={2.4} className="p-0">
                                    <WorkOutlineOutlinedIcon className="fs-14" />
                                    <br />
                                    <span className={styles.iconValue}>
                                        {totalSold}
                                    </span>
                                </Grid>
                                <Grid item xs={2.4} className="p-0">
                                    <ReplayOutlinedIcon className="fs-14" />
                                    <br />
                                    <span className={styles.iconValue}>
                                        {totalReturn}
                                    </span>
                                </Grid>
                                <Grid item xs={2.4} className="p-0">
                                    <PercentOutlinedIcon className="fs-14" />
                                    <br />
                                    <span className={styles.iconValue}>
                                        {totalPlatCommission}
                                    </span>
                                </Grid>
                                <Grid item xs={2.4} className="p-0">
                                    <StarBorderOutlinedIcon className="fs-14" />
                                    <br />
                                    <span className={styles.iconValue}>
                                        {totalRating}
                                    </span>
                                </Grid>
                            </Grid>
                        </Box>
                    </div>
                </Card>
            </div>
        </>
    );
}