import React, { useState } from "react";
import {
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Typography,
} from "@mui/material";
import styles from "../shared/LeftNavigations.module.css";
import { useRouter } from "next/navigation";
import Card from "@material-ui/core/Card";
import Avatar from "@material-ui/core/Avatar";
import appStore from "../public/icons/Googal play.png";
import appleStore from "../public/icons/apple.png";
import { feedSettingPage } from "../core/navigationConstants";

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
  path:string;
}
interface TabData {
  value: string;
  selectedIcon?: string;
  unselectedIcon?: string;
  path:string;
}

export default function LeftNavigation(prop: LeftNavigationData) {
  const router = useRouter();
  const [value, setValue] = useState("recents");
  const handleChange = (newValue: string) => {
    setValue(newValue);
    prop?.headerData.map((x:HeaderData)=>{
      if (newValue === x.value) {
        router.push(x.path)
      }
    })
    prop?.tabData.map((x:TabData)=>{
      if (newValue === x.value) {
        router.push(x.path)
      }
    })
  };
  console.log(feedSettingPage);

  return (
    <div className="overflow-visible!important">
      <Drawer
        className={`${styles.mobileDrawer} overflow-visible!important`}
        variant="permanent"
        anchor="left"
      >
        {/* <div className={`${styles.userProfileCard}`}>
          <div className="mx-auto text-center mt-2">
            <Avatar src="/broken-image.jpg" className="mx-auto" />
            <h5>Guest00</h5>
            <h1 className="my-4">Sign up/Login</h1>
          </div>

        </div> */}
        <div className={`${styles.userProfileCard}`}>
          <div className="mx-auto text-center mt-2">
              <img src="https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/27_16977812634956_shopygram_image.webp" alt="" className={styles.user_profile}/>
            
            <h5 className="mt-2">abdul hashim</h5>
            <h1>abdul@gmail.com</h1>
            <h1>7028695046</h1>
          </div>
          <Grid container className="text-center mt-2">
            <Grid xs className="cursor-pointer">
              <strong>{"2"}</strong>
              <br />
              <strong>Following</strong>
            </Grid>
            <Grid xs className="cursor-pointer">
              <strong>{"2"}</strong>
              <br />
              <strong>Likes</strong>
            </Grid>
          </Grid>
        </div>
        {/* <Typography
          variant="h6"
          noWrap
          component="div"
        >
          <img src={prop.logo} className="m-2" width='160px' height='40px' alt="logo" />
        </Typography> */}
        <List
          style={{
            backgroundColor: "rgb(205 205 205 / 46%)",
            borderRadius: "20px",
            padding: "2px",
          }}
        >
          {prop?.tabData?.map((tab: TabData) => (
            <ListItem
              className="pb-3"
              key={tab.value}
              button
              selected={value === tab.value}
              onClick={() => handleChange(tab.value)}
            >
              <ListItemIcon>
              <img src={value === tab.value ? tab.selectedIcon : tab.unselectedIcon} alt="" width='25px'/>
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
              <img src={value === tab.value ? tab.selectedIcon : tab.unselectedIcon} alt="" width='25px'/>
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
        <div>
          {feedSettingPage.map((x) => (
            <h4
              className="p-1 cursor-pointer"
              key={x.id}
              onClick={() => handleChange(x.name)}
            >
              {x.name}
            </h4>
          ))}
        </div>
      </Drawer>
    </div>
  );
}
