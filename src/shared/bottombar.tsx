import BottomNavigation from '@mui/material/BottomNavigation';
import BottomNavigationAction from '@mui/material/BottomNavigationAction';
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined';
import ShoppingBagIcon from '@mui/icons-material/ShoppingBag';
import HouseOutlinedIcon from '@mui/icons-material/HouseOutlined';
import HouseIcon from '@mui/icons-material/House';
import SearchOutlinedIcon from '@mui/icons-material/SearchOutlined';
import SearchIcon from '@mui/icons-material/Search';
import AddCircleOutlineOutlinedIcon from '@mui/icons-material/AddCircleOutlineOutlined';
import AddCircleIcon from '@mui/icons-material/AddCircle';
import AccountCircleOutlinedIcon from '@mui/icons-material/AccountCircleOutlined';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import React from 'react';
import styles from './bottombar.module.css'

export default function ButtomBar(){
    const [value, setValue] = React.useState('recents');

    const handleChange = (event: React.SyntheticEvent, newValue: string) => {
      setValue(newValue);
    };
    return (
        <BottomNavigation sx={{ flexGrow: 1 }} className={styles.footerMain} value={value} onChange={handleChange}>
          <BottomNavigationAction
            value="recents"
            icon={value === 'recents' ? <HouseIcon className={styles.iconSize}/> : <HouseOutlinedIcon className={styles.iconSize} />}
          />
          <BottomNavigationAction
            value="favorites"
            icon={value === 'favorites' ? <SearchIcon className={styles.iconSize}/> : <SearchOutlinedIcon className={styles.iconSize} />}
          />
          <BottomNavigationAction
            value="nearby"
            icon={value === 'nearby' ? <AddCircleIcon className={styles.iconSize}/> : <AddCircleOutlineOutlinedIcon className={styles.iconSize} />}
          />
          <BottomNavigationAction
            value="bag"
            icon={value === 'bag' ? <ShoppingBagIcon className={styles.iconSize}/> : <ShoppingBagOutlinedIcon className={styles.iconSize} />}
          />
          <BottomNavigationAction
            value="profile"
            icon={value === 'profile' ? <AccountCircleIcon className={styles.iconSize}/> :<AccountCircleOutlinedIcon className={styles.iconSize} />}
          />
        </BottomNavigation>
      );
}