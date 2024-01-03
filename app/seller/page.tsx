'use client';
import * as React from "react";
import Avatar from "@mui/material/Avatar";
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import { dashboardPage, products, posts, followers } from "../../core/navigationConstants";
import { sellerDashboardPage } from "../../core/navigationConstants";
import { MSButton } from "../../components/button/page";
import { useRouter } from "next/navigation";
import { SELLER_REGISTRATION, FOLLOWERS } from '../../core/routes'
import style from "./style.module.css";
import ListItems from "../../components/list-Item/page";
import { EditIcon } from "../../components/MUI-icons/page";

const gotToProductList = () => { };
const gotToPostList = () => { };
const gotoAddPost = () => { };
const gotoAddProduct = () => { };

export default function Dashboardseller() {
  const router = useRouter();

  function onEditProfile() {
    router.push(SELLER_REGISTRATION)
  };
  const gotToFollowers = () => {
    router.push(FOLLOWERS);
  };

  return (
    <div>
      <h2 className={style.header}>{dashboardPage}{"Seller Name"}</h2>
      <div>
        <Box sx={{ flexGrow: 2 }}>
          <Grid container className={style.topMenu}>
            <Grid xs>
              <Avatar className={style.avatar} src="/broken-image.jpg" />
            </Grid>
            <Grid xs onClick={gotToProductList} className="cursor-pointer">
              <strong>{"143"}</strong>
              <br />
              <strong>{products}</strong>
            </Grid>
            <Grid xs onClick={gotToPostList} className="cursor-pointer">
              <strong>{"229"}</strong>
              <br />
              <strong>{posts}</strong>
            </Grid>
            <Grid xs onClick={gotToFollowers} className="cursor-pointer">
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
            <Grid xs={10.9}>
              <strong>@Khuzaima_Darbar</strong>
              <MSButton
                onClick={gotoAddProduct}
                size="small"
                className="ml-12"
                text="verified"
                
              />
            </Grid>
            <Grid onClick={onEditProfile} xs={1.1} className={style.topMenu}>
              <EditIcon />
            </Grid>
          </Grid>
        </Box>
      </div>
      <div>
        <Box>
          <Grid container spacing={2}>
            <Grid item xs={6}>
              <MSButton
                onClick={gotoAddProduct}
                size="medium"
                className="w-full"
                text="+Add Product"
              />
            </Grid>
            <Grid item xs={6}>
              <MSButton
                onClick={gotoAddPost}
                size="medium"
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
                className="w-full"
                text="Todays sale"
              />
            </Grid>
            <Grid item xs={6}>
              <MSButton
                onClick={gotoAddPost}
                size="medium"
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