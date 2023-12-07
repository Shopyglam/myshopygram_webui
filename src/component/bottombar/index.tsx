import { Box } from '@mui/material';
import BottomNavigation from '@mui/material/BottomNavigation';
import BottomNavigationAction from '@mui/material/BottomNavigationAction';
import { useRouter } from 'next/navigation';
import React, { useState } from 'react';
import {HOME,SELLER,MYACCOUNT, WISHLIST,EXPRLORE,BAG} from '../../core/routes'

interface ButtombarData{
  tabButton:string;
  tabData?:any;
  footerMain:string;
  iconSize?:string
}
interface TabData {
  value: string;
  selectedIcon: React.ReactNode;
  unselectedIcon: React.ReactNode;
  path:string
}
export default function ButtomBar(props: ButtombarData) {
  const router = useRouter();
  const [value, setValue] = useState('recents');
  const handleChange = (event: React.SyntheticEvent<Element, Event>, newValue: string) => {
    setValue(newValue);
    props?.tabData.map((x:TabData)=>{
      if (newValue === x.value) {
        router.push(x.path)
      }
    })
  };
  return (
    <Box sx={{ flexGrow: 1, display: { xs: "block", sm: "block", lg: "none" } }} >
      <BottomNavigation sx={{ flexGrow: 1 }} className={props.footerMain} value={value} onChange={handleChange}>
        {props?.tabData?.map((tab: TabData) => (
          <BottomNavigationAction
            key={tab.value}
            className={props.tabButton}
            value={tab.value}
            icon={value === tab.value ? tab.selectedIcon : tab.unselectedIcon}
          />
        ))}
      </BottomNavigation>
    </Box>
  );
}