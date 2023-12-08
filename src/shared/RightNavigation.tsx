import * as React from "react";
import Avatar from "@mui/material/Avatar";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemText from "@mui/material/ListItemText";
import { Box, Drawer, Typography } from "@mui/material";
import styles from "../shared/LeftNavigations.module.css";
import instagramIcon from "../public/icons/2.png";
import facbookIcon from "../public/icons/3.png";
import facbookIcon1 from "../public/icons/4.png";
import { MSButton } from "../component/button";
import Grid from "@material-ui/core/Grid";
export default function RightNavigation() {
  return (
    <div>
      <Drawer
        className={`${styles.mobileDrawer} `}
        variant="permanent"
        anchor="right"
      >
        <div className={`m-2 ${styles.inlineFlex}`}>
          Follow us on:
          <div className={`pl-2 ${styles.inlineFlex}`}>
            <img src={instagramIcon.src} width="25px" className="mx-2" alt="" />
            <img src={facbookIcon.src} width="25px" className="mx-2" alt="" />
            <img src={facbookIcon1.src} width="25px" className="mx-2" alt="" />
          </div>
        </div>

        <Box>
          <Typography className="ml-2">Creaters You Follow</Typography>
          <List
            aria-labelledby="ellipsis-list-demo"
            sx={{ "--ListItemDecorator-size": "56px" }}
          >
            <ListItem>
              <Avatar src="/static/images/avatar/1.jpg" />
              <ListItemText className="m-2">
                <Grid container spacing={2}>
                  <Grid item xs={6}>
                    <span>Abdul</span>{" "}
                  </Grid>
                  <Grid item xs={6}>
                    <span>
                      <MSButton
                        className={`float-lg-end rounded-full ${styles.followButton}`}
                        text="Follow"
                        color="msSecondaryBgColor"
                      />
                    </span>
                  </Grid>
                </Grid>
                <h5> abdulhashim85</h5>
              </ListItemText>
            </ListItem>
            <ListItem>
              <Avatar src="/static/images/avatar/2.jpg" />
              <ListItemText className="m-2">
                <Grid container spacing={2}>
                  <Grid item xs={6}>
                    <span>kashinat@123</span>{" "}
                  </Grid>
                  <Grid item xs={6}>
                    <span>
                      <MSButton
                        className={`float-lg-end rounded-full ${styles.followButton}`}
                        text="Follow"
                        color="msSecondaryBgColor"
                      />
                    </span>
                  </Grid>
                </Grid>
                <h5>Khashinath</h5>
              </ListItemText>
            </ListItem>
          </List>
        </Box>
      </Drawer>
    </div>
  );
}
