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
import shape1 from '../public/icons/shape (1).svg' 
import shape2 from '../public/icons/shape (2).svg' 
import nitification2 from '../public/icons/shape (3).svg' 
import shape4 from '../public/icons/shape (4).svg'
import vecter from '../public/icons/Vector (2).svg'
import nitification from '../public/icons/Notification Vector (2).svg'
import grid from '../public/icons/grid-4.svg'
import grid2 from '../public/icons/Category vector (1).svg'
import Search from '../public/icons/Search.svg'
import Search2 from '../public/icons/Search.svg'
import home from '../public/icons/home-1.svg'
import home2 from '../public/icons/Home Vector (2).svg'
import wishlistv from '../public/icons/Wishlist vector (1).svg'
import bag1 from '../public/icons/bag vector (3).svg'
import profile from '../public/icons/Profile.svg'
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
      selectedIcon: home2.src,
      unselectedIcon: home.src,
    },
    {
      value: 'Explore',
      selectedIcon: Search2.src,
      unselectedIcon: Search.src,
    },
    {
      value: 'Seller',
      selectedIcon: shape1.src,
      unselectedIcon: shape1.src,
    },
    {
      value: 'Bag',
      selectedIcon: bag1.src,
      unselectedIcon: vecter.src,
    },
    {
      value: 'Profile',
      selectedIcon: profile.src,
      unselectedIcon: shape4.src,
    },
  ];
  let headerData = [
    {
      value: 'Notification',
      selectedIcon: nitification.src,
      unselectedIcon: nitification2.src
    },
    {
      value: 'Wishlist',
      unselectedIcon: shape2.src,
      selectedIcon: wishlistv.src
    },
    {
      value: 'Categrory',
      selectedIcon: grid2.src,
      unselectedIcon: grid.src
    }
  ]
  return (
    <>
    {
      currentPath=='/home'? <Header headerData={headerData} logo={MSLOGO} /> :''
    }
    <div className='flex'>
      <div>
        {showSidebars && <LeftNavigation iconSize={styles.iconSize} tabButton={styles.tabButton} tabData={tabData} footerMain={styles.footerMain} headerData={headerData} logo={MSLOGO} />}
      </div>
      <div className='center'>
        <div>{children}</div>
      </div>
      <div>
        {showSidebars && <RightNavigation />}
      </div>
    </div>
    <ButtomBar iconSize={styles.iconSize} tabButton={styles.tabButton} tabData={tabData} footerMain={styles.footerMain}/>
    </>
  );
};

export default Layout;