import * as React from "react";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemText from "@mui/material/ListItemText";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import Avatar from "@mui/material/Avatar";
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";
import ModeEditOutlineOutlinedIcon from "@mui/icons-material/ModeEditOutlineOutlined";
import { sellerDashboardPage } from "../../data/sellerdashboardNavigators";
import style from "./style.module.css";
import { MSButton } from "../../component/button";
import { useRouter } from "next/navigation";
const gotToProductList = () => {};
const gotToPostList = () => {};
const gotToFollowers = () => {};
const gotoAddPost = () => {};
const gotoAddProduct = () => {};

export default function Dashboardseller() {
  const router = useRouter();
function  onEditProfile  ()  {
 router.push('/seller/registration')
};
  return (
    <div>
      <h2 className={style.header}>Dashboard of Usman Ustaad</h2>
      <div>
        <Box sx={{ flexGrow: 2 }}>
          <Grid container className={style.topMenu}>
            <Grid xs>
              <Avatar className={style.avatar} src="/broken-image.jpg" />
            </Grid>
            <Grid xs onClick={gotToProductList} className="cursor-pointer">
              <strong>{"143"}</strong>
              <br />
              <strong>Products</strong>
            </Grid>
            <Grid xs onClick={gotToPostList} className="cursor-pointer">
              <strong>{"229"}</strong>
              <br />
              <strong>Post</strong>
            </Grid>
            <Grid xs onClick={gotToFollowers} className="cursor-pointer">
              <strong>{"50"}</strong>
              <br />
              <strong>Followers</strong>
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
              <ModeEditOutlineOutlinedIcon />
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
                variant="text"
                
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
      <List
        className={style.dividers}
        component="nav"
        aria-label="account folders"
      >
        {sellerDashboardPage.map((page, index) => (
          <div key={index}>
            <ListItem button divider className={style.buttons}>
              <ListItemText primary={page.name} />
              <ChevronRightIcon className={style.iconSize} />
            </ListItem>
            {/* {index < myAccountPages.length - 1 && <Divider light />} */}
          </div>
        ))}
      </List>
    </div>
  );
}
