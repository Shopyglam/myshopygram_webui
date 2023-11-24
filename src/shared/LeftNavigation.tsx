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
}
interface TabData {
  value: string;
  selectedIcon: React.ReactNode;
  unselectedIcon: React.ReactNode;
}

export default function LeftNavigation(prop: LeftNavigationData) {
  const router = useRouter();
  const [value, setValue] = useState('recents');
  const handleChange = (newValue:string) => {
    setValue(newValue);
    if (newValue=='Home') {
      router.push('/home')
      }
      else if (newValue=='Explore') {
        router.push('/search-explore')
      }
      else if (newValue=='Seller') {
        router.push('/seller')
      }
      else if (newValue=='Bag') {
        router.push('/bag')
      }
      else if (newValue=='Profile') {
        router.push('/myaccount')
      }
      else if (newValue=='Wishlist') {
        router.push('/myaccount/wishlist')
      }
      else if (newValue=='Notification') {
        router.push('/notification')
      }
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
