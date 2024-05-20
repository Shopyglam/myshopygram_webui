"use client";
import * as React from "react";
import Avatar from "@mui/material/Avatar";
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import { dashboardPage,products,posts,followers} from "../../../core/navigationConstants";
import { sellerDashboardPage } from "../../../core/navigationConstants";
import { MSButton } from "../../Shared/button/page";
import { useRouter } from "next/navigation";
import { SELLER_REGISTRATION, FOLLOWERS,postImageAdd, postUpload,MANAGE_PRODUCTS,MANAGE_POST, ADD_PRODUCT} from "../../../core/routes";
import style from "../../../app/seller/style.module.css";
import ListItems from "../../Shared/list-Item/page";
import { EditIcon } from "../../Shared/MUI-icons/page";
import { Get_Seller_Info } from "@/graphql/queries/sellerInfo";
import { useQuery } from "@apollo/client";


const gotoAddProduct = () => {};

export default function Dashboardseller() {
  const { loading, error, data } = useQuery(Get_Seller_Info);
  console.log(data?.getSellerInfo);
  if (data?.getSellerInfo) {
    localStorage.setItem("sellerInfo", JSON.stringify(data?.getSellerInfo));
  }

  const router = useRouter();
  const addProduct = () => {
    router.push(ADD_PRODUCT);
  };
  const gotToProductList = () => {
    router.push(MANAGE_PRODUCTS);
  };
  const gotToPostList = () => {
    router.push(MANAGE_POST);
  };
  const gotoAddPost = () => {
    router.push(postUpload);
  };
  function onEditProfile() {
    router.push(SELLER_REGISTRATION);
  }
  const gotToFollowers = () => {
    router.push(FOLLOWERS);
  };

  function getStatusText(status: any) {
    switch (status) {
      case "active":
        return "Active";
      case "inactive":
        return "Inactive";
      case "reject":
        return "Reject";
      case "unverified":
        return "Unverified";
      case "verified":
        return "Verified";
      default:
        return "";
    }
  }

  return (
    <div>
      <h2 className={style.header}>
        {dashboardPage} of
        {data?.getSellerInfo?.basicInfo?.shopName}
      </h2>
      <div>
        <Box sx={{ flexGrow: 2 }}>
          <Grid container className={style.topMenu}>
            <Grid item xs>
              <Avatar className={style.avatar} src="/broken-image.jpg" />
            </Grid>
            <Grid item xs onClick={gotToProductList} className="cursor-pointer">
              <strong>{"143"}</strong>
              <br />
              <strong>{products}</strong>
            </Grid>
            <Grid item xs onClick={gotToPostList} className="cursor-pointer">
              <strong>{"229"}</strong>
              <br />
              <strong>{posts}</strong>
            </Grid>
            <Grid item xs onClick={gotToFollowers} className="cursor-pointer">
              <strong>{"50"}</strong>
              <br />
              <strong>{followers}</strong>
            </Grid>
          </Grid>
        </Box>
      </div>
      <div>
        <Box>
          <Grid container className={style.userName}>
            <Grid item lg={10.2} md={10.5} sm={8.3} xs={8.9}>
              <strong className="oneLine my-2">@{data?.getSellerInfo.basicInfo.userName}</strong>
            </Grid>
            <Grid
              item
              onClick={onEditProfile}
              xs={1.1}
              className={style.editIcon}
            >
              <MSButton
                onClick={gotoAddProduct}
                size="small"
                className={`mx-5 ${getStatusText("active")}`}
                text={getStatusText("active")}
              />
              <EditIcon />
            </Grid>
          </Grid>
        </Box>
      </div>
      <div className="p-2">
        <Box>
          <Grid container spacing={2}>
            <Grid item xs={6}>
              <MSButton
                onClick={addProduct}
                size="medium"
                className="w-full"
                color="bgRedMaroon"
                text="+Add Product"
              />
            </Grid>
            <Grid item xs={6}>
              <MSButton
                onClick={gotoAddPost}
                size="medium"
                color="bgRedMaroon"
                className="w-full"
                text="+Add post"
              />
            </Grid>
          </Grid>
        </Box>
        <Box className="pt-1">
          <Grid container spacing={2}>
            <Grid item xs={6}>
              <MSButton
                onClick={gotoAddProduct}
                size="medium"
                color="bgRedMaroon"
                className="w-full"
                text="Todays sale"
              />
            </Grid>
            <Grid item xs={6}>
              <MSButton
                onClick={gotoAddPost}
                size="medium"
                color="bgRedMaroon"
                className="w-full bg-blue"
                text="Product Sold"
              />
            </Grid>
          </Grid>
        </Box>
      </div>
      <ListItems tabsAndPathData={sellerDashboardPage} />
    </div>
  );
}
