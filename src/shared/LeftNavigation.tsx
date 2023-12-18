import React, { useState } from "react";
import {
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
} from "@mui/material";
import styles from "../shared/LeftNavigations.module.css";
import { useRouter } from "next/navigation";
import appStore from "../public/icons/Googal play.png";
import appleStore from "../public/icons/apple.png";

import Grid from "@material-ui/core/Grid";

interface LeftNavigationData {
  iconSize?: string;
  tabButton: string;
  tabData?: any;
  footerMain: string;
  headerData: any;
  logo: string;
}
interface HeaderData {
  value: string;
  selectedIcon?: string;
  unselectedIcon?: string;
  path: string;
}
interface TabData {
  value: string;
  selectedIcon?: string;
  unselectedIcon?: string;
  path: string;
}

export default function LeftNavigation(prop: LeftNavigationData) {
  const router = useRouter();
  const [value, setValue] = useState("recents");
  const handleChange = (newValue: string) => {
    setValue(newValue);
    prop?.headerData.map((x: HeaderData) => {
      if (newValue === x.value) {
        router.push(x.path);
      }
    });
    prop?.tabData.map((x: TabData) => {
      if (newValue === x.value) {
        router.push(x.path);
      }
    });
  };
  return (
    <div >
      <Drawer
        className={`${styles.mobileDrawer} css-bzv0vy-MuiPaper-root-MuiDrawer-paper`}
        variant="permanent"
        anchor="left"
      >
        <Grid style={{ marginLeft: "25px" }}>
          <Grid xs={4}>
            <div className={`${styles.userProfileCard}`}>
              <div className="mx-auto text-center mt-2 text-slate-400">
                <img
                  src="https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/27_16977812634956_shopygram_image.webp"
                  alt=""
                  className={`${styles.user_profile}`}
                />
                <h5 className="mt-4 font-bold fs-20 oneLine">abdul hashim</h5>
                <p className="pt-1 fs-14 oneLine">abdul@gmail.com</p>
                <p className="pt-1 fs-14 oneLine">7028695046</p>
              </div>
              <Grid container className="text-center mt-2">
                <Grid xs className="cursor-pointer">
                  <strong>{"2"}</strong>
                  <br />
                  <span>Following</span>
                </Grid>
                <Grid xs className="cursor-pointer">
                  <strong>{"2"}</strong>
                  <br />
                  <span>Likes</span>
                </Grid>
              </Grid>
            </div>
          </Grid>
          <Grid xs={8}>
            <List className={styles.card_list}>
              {prop?.tabData?.map((tab: TabData) => (
                <ListItem
                  className="py-3"
                  key={tab.value}
                  button
                  selected={value === tab.value}
                  onClick={() => handleChange(tab.value)}
                >
                  <ListItemIcon>
                    <img
                      src={
                        value === tab.value
                          ? tab.selectedIcon
                          : tab.unselectedIcon
                      }
                      alt=""
                      width="25px"
                      style={{height:'25px'}}
                    />
                    {/* {value === tab.value ? tab.selectedIcon : tab.unselectedIcon} */}
                  </ListItemIcon>
                  <ListItemText primary={tab.value} />
                </ListItem>
              ))}
              {prop?.headerData?.map((tab: HeaderData) => (
                <ListItem
                  className="pb-3"
                  key={tab.value}
                  button
                  selected={value === tab.value}
                  onClick={() => handleChange(tab.value)}
                >
                  <ListItemIcon>
                    <img
                      src={
                        value === tab.value
                          ? tab.selectedIcon
                          : tab.unselectedIcon
                      }
                      alt=""
                      width="25px"
                      style={{height:'25px'}}
                    />
                  </ListItemIcon>
                  <ListItemText primary={tab.value} />
                </ListItem>
              ))}
              <div className="text-center">
                <p>Download app</p>
                <div className={`${styles.inlineFlex}`}>
                  <img src={appStore.src} width="80px" alt="" />
                  <img src={appleStore.src} width="80px" alt="" />
                </div>
              </div>
            </List>
          </Grid>
        </Grid>
      </Drawer>
    </div>
  );
}
