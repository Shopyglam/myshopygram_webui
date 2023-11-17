import 'bootstrap/dist/css/bootstrap.css'
import Header from '../component/header/index';
import ButtomBar from '../component/bottombar/index';
import styles from '../component/bottombar/style.module.css'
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
import NotificationsIcon from "@mui/icons-material/Notifications";
import BookmarkBorderOutlinedIcon from "@mui/icons-material/BookmarkBorderOutlined";
import GridViewOutlinedIcon from "@mui/icons-material/GridViewOutlined";
import NotificationsNoneOutlinedIcon from '@mui/icons-material/NotificationsNoneOutlined';
import BookmarkOutlinedIcon from '@mui/icons-material/BookmarkOutlined';
import { Badge } from '@mui/material';
import Home2 from './home';
import { MSLOGO } from '../core/constant';
import LeftNavigation from '../shared/LeftNavigation';
import RightNavigation from '../shared/RightNavigation';
import { ReactNode } from 'react';
interface LayoutProps {
  children: React.ReactNode;
  showSidebars?: boolean;
}

const Layout: React.FC<LayoutProps> = ({ showSidebars = true , children}) => {
  const tabData = [
    {
      value: 'Home',
      selectedIcon: <HouseIcon className={styles.iconSize} />,
      unselectedIcon: <HouseOutlinedIcon className={styles.iconSize} />,
    },
    {
      value: 'Favorites',
      selectedIcon: <SearchIcon className={styles.iconSize} />,
      unselectedIcon: <SearchOutlinedIcon className={styles.iconSize} />,
    },
    {
      value: 'Nearby',
      selectedIcon: <AddCircleIcon className={styles.iconSize} />,
      unselectedIcon: <AddCircleOutlineOutlinedIcon className={styles.iconSize} />,
    },
    {
      value: 'Bag',
      selectedIcon: <ShoppingBagIcon className={styles.iconSize} />,
      unselectedIcon: <ShoppingBagOutlinedIcon className={styles.iconSize} />,
    },
    {
      value: 'Profile',
      selectedIcon: <AccountCircleIcon className={styles.iconSize} />,
      unselectedIcon: <AccountCircleOutlinedIcon className={styles.iconSize} />,
    },
  ];
  let headerData = [
    {
      value: 'Notification',
      selectedIcon: <Badge badgeContent={17} color="error"><NotificationsIcon style={{ color: "black" }} className={styles.iconSize} /></Badge>,
      unselectedIcon: <Badge badgeContent={17} color="error" style={{ color: "black" }} ><NotificationsNoneOutlinedIcon className={styles.iconSize} /></Badge>
    },
    {
      value: 'Wishlist',
      unselectedIcon: <BookmarkBorderOutlinedIcon style={{ color: "black" }} className={styles.iconSize} />,
      selectedIcon: <BookmarkOutlinedIcon style={{ color: "black" }} className={styles.iconSize} />
    },
    {
      value: 'Categrory',
      selectedIcon: <GridViewOutlinedIcon style={{ color: "black" }} className={styles.iconSize} />,
      unselectedIcon: <GridViewOutlinedIcon style={{ color: "black" }} className={styles.iconSize} />
    }
  ]
  return (
    <>
    <div>
      <Header headerData={headerData} logo={MSLOGO} />
      {showSidebars && <LeftNavigation iconSize={styles.iconSize} tabButton={styles.tabButton} tabData={tabData} footerMain={styles.footerMain} headerData={headerData} logo={MSLOGO} />}
      <div style={{ flex: 1, padding: '20px' }}>{children}</div>
      {showSidebars && <RightNavigation />}
    </div>
    <ButtomBar iconSize={styles.iconSize} tabButton={styles.tabButton} tabData={tabData} footerMain={styles.footerMain}/>
    </>
  );
};

export default Layout;


// import 'bootstrap/dist/css/bootstrap.css'
// import Header from '../component/header/index';
// import ButtomBar from '../component/bottombar/index';
// import styles from '../component/bottombar/style.module.css'
// import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined';
// import ShoppingBagIcon from '@mui/icons-material/ShoppingBag';
// import HouseOutlinedIcon from '@mui/icons-material/HouseOutlined';
// import HouseIcon from '@mui/icons-material/House';
// import SearchOutlinedIcon from '@mui/icons-material/SearchOutlined';
// import SearchIcon from '@mui/icons-material/Search';
// import AddCircleOutlineOutlinedIcon from '@mui/icons-material/AddCircleOutlineOutlined';
// import AddCircleIcon from '@mui/icons-material/AddCircle';
// import AccountCircleOutlinedIcon from '@mui/icons-material/AccountCircleOutlined';
// import AccountCircleIcon from '@mui/icons-material/AccountCircle';
// import NotificationsIcon from "@mui/icons-material/Notifications";
// import BookmarkBorderOutlinedIcon from "@mui/icons-material/BookmarkBorderOutlined";
// import GridViewOutlinedIcon from "@mui/icons-material/GridViewOutlined";
// import NotificationsNoneOutlinedIcon from '@mui/icons-material/NotificationsNoneOutlined';
// import BookmarkOutlinedIcon from '@mui/icons-material/BookmarkOutlined';
// import Logins from './login';
// import SideBar from '../shared/LeftNavigation';
// import LeftNavigation from '../shared/LeftNavigation';
// import { Badge } from '@mui/material';
// import RightNavigation from '../shared/RightNavigation';
// import Home2 from './home';
// import { MSLOGO } from '../core/constant';
// const Home: React.FC = () => {
//   <div></div>
//   const tabData = [
//     {
//       value: 'Home',
//       selectedIcon: <HouseIcon className={styles.iconSize} />,
//       unselectedIcon: <HouseOutlinedIcon className={styles.iconSize} />,
//     },
//     {
//       value: 'Favorites',
//       selectedIcon: <SearchIcon className={styles.iconSize} />,
//       unselectedIcon: <SearchOutlinedIcon className={styles.iconSize} />,
//     },
//     {
//       value: 'Nearby',
//       selectedIcon: <AddCircleIcon className={styles.iconSize} />,
//       unselectedIcon: <AddCircleOutlineOutlinedIcon className={styles.iconSize} />,
//     },
//     {
//       value: 'Bag',
//       selectedIcon: <ShoppingBagIcon className={styles.iconSize} />,
//       unselectedIcon: <ShoppingBagOutlinedIcon className={styles.iconSize} />,
//     },
//     {
//       value: 'Profile',
//       selectedIcon: <AccountCircleIcon className={styles.iconSize} />,
//       unselectedIcon: <AccountCircleOutlinedIcon className={styles.iconSize} />,
//     },
//   ];
//   let headerData=[
//     {
//       value: 'Notification',
//       selectedIcon:<Badge badgeContent={17} color="error"><NotificationsIcon style={{ color: "black" }} className={styles.iconSize}/></Badge>,
//       unselectedIcon:  <Badge badgeContent={17} color="error" style={{ color: "black" }} ><NotificationsNoneOutlinedIcon className={styles.iconSize}/></Badge> 
//     },
//     {
//       value: 'Wishlist',
//       unselectedIcon:<BookmarkBorderOutlinedIcon style={{ color: "black" }} className={styles.iconSize}/>,
//        selectedIcon:  <BookmarkOutlinedIcon style={{ color: "black" }} className={styles.iconSize}/>
//     },
//     {
//       value: 'Categrory',
//       selectedIcon:<GridViewOutlinedIcon style={{ color: "black" }} className={styles.iconSize}/>,
//       unselectedIcon: <GridViewOutlinedIcon style={{ color: "black" }} className={styles.iconSize}/>
//     }
//   ]
//     return <div>
//       <Header headerData={headerData} logo={MSLOGO}/>
//       <LeftNavigation iconSize={styles.iconSize} tabButton={styles.tabButton} tabData={tabData} footerMain={styles.footerMain} headerData={headerData} logo={MSLOGO}/>
//       <Home2/>
//       <RightNavigation/>
//       <ButtomBar iconSize={styles.iconSize} tabButton={styles.tabButton} tabData={tabData} footerMain={styles.footerMain}/>
//     </div>
//   };

//   export default Home;
