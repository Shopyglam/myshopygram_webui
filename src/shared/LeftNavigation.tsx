import React, { useState } from "react";
import {
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Typography,
} from "@mui/material";
import styles from '../shared/LeftNavigations.module.css'
import { useRouter } from "next/navigation";

interface LeftNavigationData{
  iconSize ?:string;
  tabButton:string;
  tabData?:any;
  footerMain:string;
  headerData:any;
  logo:string
}
interface HeaderData {
  value: string;
  selectedIcon: React.ReactNode;
  unselectedIcon?: React.ReactNode;
  path:string;
}
interface TabData {
  value: string;
  selectedIcon: React.ReactNode;
  unselectedIcon: React.ReactNode;
  path:string;
}

export default function LeftNavigation(prop: LeftNavigationData) {
  const router = useRouter();
  const [value, setValue] = useState('recents');
  const handleChange = (newValue:string) => {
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
  return (
    <div>
      <Drawer className={styles.mobileDrawer} variant="permanent" anchor="left">
        <Typography
          variant="h6"
          noWrap
          component="div"
        >
          <img src={prop.logo} className="m-2" width='160px' height='40px' alt="logo" />
        </Typography>
        <List>
          {prop?.tabData?.map((tab: TabData) => (
            <ListItem
              className="pb-3"
              key={tab.value}
              button
              selected={value === tab.value}
              onClick={() => handleChange(tab.value)}
            >
              <ListItemIcon>
                {value === tab.value ? tab.selectedIcon : tab.unselectedIcon}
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
                {value === tab.value ? tab.selectedIcon : tab.unselectedIcon}
              </ListItemIcon>
              <ListItemText primary={tab.value} />
            </ListItem>
          ))}
        </List>
      </Drawer>
    </div>
  );
}
