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
  selectedIcon: string;
  unselectedIcon: string;
}
export default function ButtomBar(props: ButtombarData) {
  const router = useRouter();
  const [value, setValue] = useState('recents');
  const handleChange = (event: React.SyntheticEvent<Element, Event>, newValue: string) => {
    setValue(newValue);
    if (newValue=='Home') {
    router.push(HOME)
    }
    else if (newValue=='Explore') {
      router.push(EXPRLORE)
    }
    else if (newValue=='Seller') {
      router.push(SELLER)
    }
    else if (newValue=='Bag') {
      router.push(BAG)
    }
    else if (newValue=='Profile') {
      router.push(MYACCOUNT)
    }
    else if (newValue=='Wishlist') {
      router.push(WISHLIST)
    }
  };
  return (
    <Box sx={{ flexGrow: 1, display: { xs: "block", sm: "block", lg: "none" } }} >
      <BottomNavigation sx={{ flexGrow: 1,display:'inline-flex',justifyContent:'space-between' }} className={props.footerMain} value={value} onChange={handleChange}>
        {props?.tabData?.map((tab: TabData) => (
             <BottomNavigationAction
             key={tab.value}
             className={props.tabButton}
             value={tab.value}
             icon={
               <img
                 src={value === tab.value ? tab.selectedIcon : tab.unselectedIcon}
                 alt=""
                 width="25px"                                                                                                                                                                 
               />
             }
           />
        ))}
      </BottomNavigation>
    </Box>
  );
}