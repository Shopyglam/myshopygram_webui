'use client';
import * as React from "react";
import Avatar from "@mui/material/Avatar";
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import { dashboardPage, products, posts, followers } from "../../../core/navigationConstants";
import { sellerDashboardPage } from "../../../core/navigationConstants";
import { MSButton } from "../../Shared/button/page";
import { useRouter } from "next/navigation";
import { SELLER_REGISTRATION, FOLLOWERS, postImageAdd, postUpload } from '../../../core/routes'
import style from '../../../app/seller/style.module.css'
import ListItems from "../../Shared/list-Item/page";
import { EditIcon } from "../../Shared/MUI-icons/page";
import SellerLeftNavList from "@/components/Shared/leftSellerNav/page";
import { useIsMobile } from "@/core/constant";
import SubHeader from "@/components/Shared/subheader/page";
import styles from '../../Pages/myaccount/address/style.module.css'

const gotoAddProduct = () => { };

export default function Dashboardseller() {
  const router = useRouter();
  const gotToProductList = () => { };
  const gotToPostList = () => { };
  const gotoAddPost = () => {
    router.push(postImageAdd)
  };
  function onEditProfile() {
    router.push(SELLER_REGISTRATION)
  };
  const gotToFollowers = () => {
    router.push(FOLLOWERS);
  };
  const isMobile = useIsMobile();

  return (
    <>
      {isMobile ? (
        <div>
          <h2 className={style.header}>{dashboardPage}{"Seller Name"}</h2>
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
                <Grid item xs={10.9}>
                  <strong>@Khuzaima_Darbar</strong>
                  <MSButton
                    onClick={gotoAddProduct}
                    size="small"
                    className="ml-12"
                    text="verified"
                  />
                </Grid>
                <Grid item onClick={onEditProfile} xs={1.1} className={style.topMenu}>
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
      ) : (
        <div >
          <SubHeader title="Dashboard of Nifa Jha" />
          <div className={`flex flex-col lg:flex-row my-4 rounded-xl ${styles.addressData}`}>
            <aside className="w-full lg:w-60 lg:min-w-[15rem] p-4 bg-white border-r">
              <nav className="space-y-1">
                <SellerLeftNavList tabsAndPathData={sellerDashboardPage} />
              </nav>
            </aside>
            <main className="flex-1 p-4">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
                <div className="flex items-center space-x-4 mb-4 lg:mb-0">
                  <Avatar>
                  </Avatar>
                  <div>
                    <h1 className="text-xl font-semibold">Nifa Jha</h1>
                    <p className="text-sm text-gray-500">@nifa_j25</p>
                  </div>
                </div>
              </div>
            </main>
          </div>
        </div>
      )}
    </>
  );
}