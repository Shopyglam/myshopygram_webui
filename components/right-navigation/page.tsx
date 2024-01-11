'use client';
import * as React from "react";
import Avatar from "@mui/material/Avatar";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemText from "@mui/material/ListItemText";
import { Box, Drawer, Typography } from "@mui/material";
import styles from "../../components/left-navigation/LeftNavigation.module.css";
import instagramIcon from "../../public/icons/2.png";
import facbookIcon from "../../public/icons/3.png";
import facbookIcon1 from "../../public/icons/4.png";
import { MSButton } from "../../components/button/page";
import Grid from "@material-ui/core/Grid";
export default function RightNavigation() {
  return (
    <div>
      <Drawer
        className={`${styles.mobileDrawer} `}
        variant="permanent"
        anchor="right"
      >
        <div className="pl-3">
          <div className={`m-2 ${styles.inlineFlex}`}>
            <strong className="fs-15 ">Follow us on:</strong>
            <div className={`pl-2 ${styles.inlineFlex}`}>
              <img
                src={instagramIcon.src}
                width="25px"
                className="mx-1"
                alt=""
              />
              <img src={facbookIcon.src} width="25px" className="mx-1" alt="" />
              <img
                src={facbookIcon1.src}
                width="25px"
                className="mx-1"
                alt=""
              />
            </div>
          </div>
          <Box>
            <strong className="ml-2 fs-15">Trending Creaters</strong>
            <List
              aria-labelledby="ellipsis-list-demo"
              sx={{ "--ListItemDecorator-size": "56px" }}
            >
              <ListItem>
                <Avatar src="https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/111_16983895536557_shopygram_image.webp" />
                <ListItemText className="m-2">
                  <Grid container spacing={2}>
                    <Grid item xs={6} style={{padding:' 8px 8px 0px 8px'}}>
                      <strong className="fs-14 oneLine">Abdul</strong>{" "}
                    </Grid>
                    <Grid item xs={6} style={{padding:' 8px 8px 0px 8px'}}>
                      <span>
                        <MSButton
                          className={`float-lg-end rounded-full ${styles.followButton} fs-14`}
                          text="Follow"
                          color="msSecondaryBgColor"
                        />
                      </span>
                    </Grid>
                  </Grid>
                  <p className="fs-11 oneLine"> abdulhashim85</p>
                </ListItemText>
              </ListItem>
              <ListItem>
                <Avatar src="https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/111_16983895536557_shopygram_image.webp" />
                <ListItemText className="m-2">
                  <Grid container spacing={2}>
                    <Grid item xs={6} style={{padding:' 8px 8px 0px 8px'}}>
                      <strong className="fs-14 ">kashinat@123</strong>{" "}
                    </Grid>
                    <Grid item xs={6} style={{padding:' 8px 8px 0px 8px'}}>
                      <span>
                        <MSButton
                          className={`float-lg-end rounded-full ${styles.followButton} fs-14`}
                          text="Following"
                          color="msSecondaryBgColor"
                        />
                      </span>
                    </Grid>
                  </Grid>
                   <p className="fs-11">Khashinath</p>
                </ListItemText>
                
              </ListItem>
              <p className="mr-2 float-right msSecondaryTextColor">See all</p>
            </List>
          </Box>
        </div>
      </Drawer>
    </div>
  );
}
