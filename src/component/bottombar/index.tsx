import { Box } from '@mui/material';
import BottomNavigation from '@mui/material/BottomNavigation';
import BottomNavigationAction from '@mui/material/BottomNavigationAction';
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
  const [value, setValue] = useState('recents');
  const handleChange = (event: React.SyntheticEvent<Element, Event>, newValue: string) => {
    setValue(newValue);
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