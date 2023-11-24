import { Box } from '@mui/material';
import BottomNavigation from '@mui/material/BottomNavigation';
import BottomNavigationAction from '@mui/material/BottomNavigationAction';
import { useRouter } from 'next/navigation';
import React, { useState } from 'react';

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
}
export default function ButtomBar(props: ButtombarData) {
  const router = useRouter();
  const [value, setValue] = useState('recents');
  const handleChange = (event: React.SyntheticEvent<Element, Event>, newValue: string) => {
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