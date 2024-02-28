"use client";
import { Box } from "@mui/material";
import BottomNavigation from "@mui/material/BottomNavigation";
import BottomNavigationAction from "@mui/material/BottomNavigationAction";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import {
  HOME,
  SELLER,
  MYACCOUNT,
  WISHLIST,
  EXPRLORE,
  BAG,
} from "../../../core/routes";
import styles from "../bottombar/style.module.css";
import { useIsMobile } from "@/core/constant";
interface BottomBarData {
  tabButton?: string;
  className?: string;
  tabData?: any;
  footerMain?: string;
  iconSize?: string;
}

interface TabData {
  value?: string;
  selectedIcon?: string;
  unselectedIcon?: string;
  path: string;
}

export default function BottomBar(props: BottomBarData) {
  const router = useRouter();
  const [value, setValue] = useState("recents");
  const isMobile = useIsMobile(); // Adjust the breakpoint as needed
  const handleChange = (
    event: React.SyntheticEvent<Element, Event>,
    newValue: string
  ) => {
    setValue(newValue);
    props?.tabData.map((x: TabData) => {
      if (newValue === x.value) {
        router.push(x.path);
      }
    });
  };

  if (!isMobile) {
    return null; // Do not render BottomBar on larger screens
  }
  return (
    <div >
    <Box
    className="bgBlack"
    sx={{
      flexGrow: 1,
      display: { xs: "block", sm: "block", md: "none", lg: "none" },
      marginTop:'50px'
    }}
  >
    <BottomNavigation
      sx={{
        display: "flex",
        justifyContent: "space-around",
        alignItems: "center",
        borderTop:"1px solid lightgray"
      }}
      className={`${props.footerMain} bgBlack`}
      value={value}
      onChange={handleChange}
    >
      {props?.tabData?.map((tab: TabData) => (
        <BottomNavigationAction
          key={tab.value}
          className={props.tabButton}
          value={tab.value}
          icon={
            <img
              src={
                value === tab.value ? tab.selectedIcon : tab.unselectedIcon
              }
              alt=""
              width="25px"
              style={{  filter: 'invert(1)'}}
            />
          }
        />
      ))}
    </BottomNavigation>
  </Box>
  </div>
  );
}
