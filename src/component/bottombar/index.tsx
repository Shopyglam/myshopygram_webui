import { Box } from '@mui/material';
import BottomNavigation from '@mui/material/BottomNavigation';
import BottomNavigationAction from '@mui/material/BottomNavigationAction';
import React, { useState } from 'react';

export default function ButtomBar(props: any) {
  const [value, setValue] = useState('recents');
  const handleChange = (event: any, newValue: any) => {
    setValue(newValue);
  };
  return (
    <Box sx={{ flexGrow: 1, display: { xs: "block", sm: "block", lg: "none" } }} >
      <BottomNavigation sx={{ flexGrow: 1 }} className={props.footerMain} value={value} onChange={handleChange}>
        {props?.tabData?.map((tab: any) => (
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