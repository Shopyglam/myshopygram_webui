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
import { MSLOGO } from '../core/constant';
import LeftNavigation from '../shared/LeftNavigation';
import RightNavigation from '../shared/RightNavigation';
import { useRouter } from 'next/router';
import { ReactNode } from 'react';
interface LayoutProps {
  children: React.ReactNode;
  showSidebars?: boolean;
}

const Layout: React.FC<LayoutProps> = ({ showSidebars = true, children }) => {
  const router = useRouter();
  const currentPath = router.pathname;
  const tabData = [
    {
      value: 'Home',
      selectedIcon: <HouseIcon className='fs-32 iconColor' />,
      unselectedIcon: <HouseOutlinedIcon className='fs-32 iconColor' />,
      path:'/home'
    },
    {
      value: 'Explore',
      selectedIcon: <SearchIcon className='fs-32 iconColor' />,
      unselectedIcon: <SearchOutlinedIcon className='fs-32 iconColor' />,
      path:'/search-explore'
    },
    {
      value: 'Seller',
      selectedIcon: <AddCircleIcon className='fs-32 iconColor' />,
      unselectedIcon: <AddCircleOutlineOutlinedIcon className='fs-32 iconColor' />,
      path:'/seller'
    },
    {
      value: 'Bag',
      selectedIcon: <ShoppingBagIcon className='fs-32 iconColor' />,
      unselectedIcon: <ShoppingBagOutlinedIcon className='fs-32 iconColor' />,
      path:'/bag'
    },
    {
      value: 'Profile',
      selectedIcon: <AccountCircleIcon className='fs-32 iconColor' />,
      unselectedIcon: <AccountCircleOutlinedIcon className='fs-32 iconColor' />,
      path:'/myaccount'
    },
  ];
  let headerData = [
    {
      value: 'Notification',
      selectedIcon: <Badge badgeContent={17} color="error"><NotificationsIcon className='fs-32 iconColor' /></Badge>,
      unselectedIcon: <Badge badgeContent={17} color="error" ><NotificationsNoneOutlinedIcon className='fs-32 iconColor' /></Badge>,
      path:'/notification'
    },
    {
      value: 'Wishlist',
      unselectedIcon: <BookmarkBorderOutlinedIcon className='fs-32 iconColor' />,
      selectedIcon: <BookmarkOutlinedIcon className='fs-32 iconColor' />,
      path:'/myaccount/wishlist'
    },
    {
      value: 'Categrory',
      selectedIcon: <GridViewOutlinedIcon className='fs-32 iconColor' />,
      unselectedIcon: <GridViewOutlinedIcon className='fs-32 iconColor' />,
      path:'/categrory'
    }
  ]
  return (
    <>
    {
      currentPath=='/home'? <Header headerData={headerData} logo={MSLOGO} /> :''
    }
    <div className='flex'>
      <div>
        {showSidebars && <LeftNavigation iconSize='fs-32 iconColor' tabButton={styles.tabButton} tabData={tabData} footerMain={styles.footerMain} headerData={headerData} logo={MSLOGO} />}
      </div>
      <div className='center'>
        <div>{children}</div>
      </div>
      <div>
        {showSidebars && <RightNavigation />}
      </div>
    </div>
    <ButtomBar iconSize='fs-32 iconColor' tabButton={styles.tabButton} tabData={tabData} footerMain={styles.footerMain}/>
    </>
  );
};

export default Layout;