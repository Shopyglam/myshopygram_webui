'use client';
import React from "react";
import Card from "@mui/material/Card";
import Grid from "@mui/material/Grid";
import Box from "@mui/material/Box";
import styles from "./style.module.css";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import WorkOutlineOutlinedIcon from "@mui/icons-material/WorkOutlineOutlined";
import ReplayOutlinedIcon from "@mui/icons-material/ReplayOutlined";
import PercentOutlinedIcon from "@mui/icons-material/PercentOutlined";
import StarBorderOutlinedIcon from "@mui/icons-material/StarBorderOutlined";
import ShopygramIcon from '../../../public/icons/shopygram 1.png'

interface DynamicUserOrderProps {
    cardImg?: string;
    productName?: string;
    description?: string;
    styleNo?: string;
    totalQuantity?: string;
    sizes?: string;
    colors?: string;
    promotedStatus?: string;
    editOrUpdate? :string
    ProductStatus?: string
    totalView?: string
    totalSold?: string
    totalReturn?: string
    totalPlatCommission?: string
    totalRating?: string
    onClick?: () => void;
}

const shopygramIcon = ShopygramIcon.src;

const goToProductDetail = () => { console.log("goToProductDetail") };
const isPromoteHandle = () => { console.log("isPromoteHandle") };
const onEditProduct = () => { console.log("onEditProduct") };
const onPostProduct = () => { console.log("onPostProduct") };
const onProductStatusHandle = () => { console.log("onProductStatusHandle") };

const ManageProductCard: React.FC<DynamicUserOrderProps> = ({
    cardImg = shopygramIcon,
    productName = "Order",
    description = "The Good Product",
    styleNo = "00000",
    totalQuantity = "0",
    sizes = "0",
    colors = "0",
    promotedStatus = "Promoted Status",
    editOrUpdate = "Edit Or Update",
    ProductStatus = "Active OR Inactive",
    totalView = "0",
    totalSold = "0",
    totalReturn = "0",
    totalPlatCommission = "0",
    totalRating = "0",
    onClick = () => { },
}) => {
    return (
        <>
            <Card className="fs-14">
                <div onClick={goToProductDetail}>
                    <Box sx={{ flexGrow: 1 }}>
                        <Grid container spacing={2}>
                            <Grid item xs={3.5}>
                                <img
                                    src={cardImg}
                                    alt="Shopygram"
                                    className={styles.orderImage}
                                />
                            </Grid>
                            <Grid item xs={8.5} >
                                <div >
                                    <Grid item xs >
                                        <strong>{productName}</strong>
                                        <br />
                                        <p className="text-[#666666] mt-1.5">
                                            <span className={styles.cardData}>{description}</span>
                                        </p>
                                        <Grid container spacing={5}>
                                            <Grid item xs={6} className={`${styles.cardData} oneLine`}>
                                                <span className="text-[#666666]"> Style.No : </span>
                                                <strong> {styleNo}</strong>
                                            </Grid>
                                            <Grid item xs={6} className={`${styles.cardData} oneLine`}>
                                                <span className="text-[#666666]"> TotalQty : </span>
                                                <strong> {totalQuantity} </strong>
                                            </Grid>
                                        </Grid>
                                        <Grid container spacing={5}>
                                            <Grid item xs={6} className={`${styles.cardData} oneLine`}>
                                                <span className="text-[#666666]"> Sizes : </span>
                                                <strong> {sizes}</strong>
                                            </Grid>
                                            <Grid item xs={6} className={`${styles.cardData} oneLine`}>
                                                <span className="text-[#666666]"> Colors : </span>
                                                <strong> {colors} </strong>
                                            </Grid>
                                        </Grid>
                                    </Grid>
                                </div>
                            </Grid>
                        </Grid>
                    </Box>
                </div>
                <div className={styles.subEvents}>
                    <Box sx={{ flexGrow: 1 }}>
                        <Grid container spacing={2} className="m-auto">
                            <Grid item xs={3.5} className="p-0 border-r-2 " onClick={isPromoteHandle}>
                                <p className={styles.subEventsLayout}>
                                    {promotedStatus}
                                </p>
                            </Grid>
                            <Grid item xs={2.5} className="p-0 border-r-2" onClick={onEditProduct}>
                                <p className={styles.subEventsLayout}>
                                    {editOrUpdate}
                                </p>
                            </Grid>
                            <Grid item xs={2.5} className="p-0 border-r-2" onClick={onPostProduct}>
                                <p className={styles.subEventsLayout}>
                                    Post
                                </p>
                            </Grid>
                            <Grid item xs={3.5} className="p-0" onClick={onProductStatusHandle} >
                                <p className="font-bold cursor-pointer">
                                    Mark as {ProductStatus}
                                </p>
                            </Grid>
                        </Grid>
                    </Box>
                </div>
                <div className="text-center">
                    <Box sx={{ flexGrow: 1 }}>
                        <Grid container spacing={2} className="m-auto">
                            <Grid item xs={2.4} className="p-0">
                                <VisibilityOutlinedIcon className={styles.iconLayout} />
                                <br />
                                <span className={styles.iconValue}>
                                    {totalView}
                                </span>
                            </Grid>
                            <Grid item xs={2.4} className="p-0">
                                <WorkOutlineOutlinedIcon className={styles.iconLayout} />
                                <br />
                                <span className={styles.iconValue}>
                                    {totalSold}
                                </span>
                            </Grid>
                            <Grid item xs={2.4} className="p-0">
                                <ReplayOutlinedIcon className={styles.iconLayout} />
                                <br />
                                <span className={styles.iconValue}>
                                    {totalReturn}
                                </span>
                            </Grid>
                            <Grid item xs={2.4} className="p-0">
                                <PercentOutlinedIcon className={styles.iconLayout} />
                                <br />
                                <span className={styles.iconValue}>
                                    {totalPlatCommission}
                                </span>
                            </Grid>
                            <Grid item xs={2.4} className="p-0">
                                <StarBorderOutlinedIcon className={styles.iconLayout} />
                                <br />
                                <span className={styles.iconValue}>
                                    {totalRating}
                                </span>
                            </Grid>
                        </Grid>
                    </Box>
                </div>
            </Card>
        </>
    );
};

export default ManageProductCard;
