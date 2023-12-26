import 'bootstrap/dist/css/bootstrap.css'
import Header from '../component/header/index';
import ButtomBar from '../component/bottombar/index';
import styles from '../component/bottombar/style.module.css'
import { Badge } from '@mui/material';
import { MSLOGO } from '../core/constant';
import LeftNavigation from '../shared/LeftNavigation';
import RightNavigation from '../shared/RightNavigation';
import { useRouter } from 'next/router';
import shape1 from '../public/icons/shape (1).svg'
import nitification2 from '../public/icons/shape (3).svg'
import shape4 from '../public/icons/shape (4).svg'
import vecter from '../public/icons/Vector (2).svg'
import nitification from '../public/icons/Fill notification.svg'
import grid from '../public/icons/grid-4.svg'
import grid2 from '../public/icons/Category vector (1).svg'
import Search from '../public/icons/Search.svg'
import Search2 from '../public/icons/Search.svg'
import home from '../public/icons/home-1.svg'
import home2 from '../public/icons/Home Vector (2).svg'
import wishlist2 from '../public/icons/Fill Wishlist (1).svg'
import wishlist from '../public/icons/Wishlist (1).svg'
import bag1 from '../public/icons/bag vector (3).svg'
import profile from '../public/icons/Profile.svg'
import setting from '../public/icons/Settings (1).svg'
interface LayoutProps {
  children: React.ReactNode;
  showSidebars?: boolean;
}

const Layout: React.FC<LayoutProps> = ({ showSidebars = true, children }) => {
  const router = useRouter();
  const currentPath = router.pathname;

  let centerStyles;
  if (currentPath === '/home') {
    centerStyles = {
      // width: '65%', 
      // margin: 'auto',
      // paddingRight: '100px', 
      // paddingLeft: '26px', 
      width: '81%',
      margin: 'auto',
      paddingRight: '295px',
    };
  } 
  else if (currentPath ==='/login') {
    centerStyles = {
      width: '75%', 
      margin: 'auto',
      paddingLeft: '0px', 
    };
  }
  else {
    centerStyles = {
      width: '80%',
      // margin: 'auto',
      paddingLeft: '50px', 
      paddingRight: '50px',
    };
  }
  const tabData = [
    {
      value: 'Home',
      selectedIcon: home2.src,
      unselectedIcon: home.src,
      path: '/home'
    },
    {
      value: 'Explore',
      selectedIcon: Search2.src,
      unselectedIcon: Search.src,
      path: '/search-explore'
    },
    {
      value: 'Seller',
      selectedIcon: shape1.src,
      unselectedIcon: shape1.src,
      path: '/seller'
    },
    {
      value: 'Bag',
      selectedIcon: bag1.src,
      unselectedIcon: vecter.src,
      path: '/bag'
    },
    {
      value: 'Profile',
      selectedIcon: profile.src,
      unselectedIcon: shape4.src,
      path: '/myaccount'
    },
    
  ];
  let headerData = [
    {
      value: 'Notification',
      selectedIcon: nitification.src,
      unselectedIcon: nitification2.src,
      path: '/notification'
    },
    {
      value: 'Wishlist',
      unselectedIcon: wishlist.src,
      selectedIcon: wishlist2.src,
      path: '/myaccount/wishlist'
    },
    {
      value: 'Categrory',
      selectedIcon: grid2.src,
      unselectedIcon: grid.src,
      path: '/categrory'

    },
    {
      value: 'Setting',
      selectedIcon: setting.src,
      unselectedIcon: setting.src,
      path: ''
    },
  ]
  return (
    <div style={{ height: '100vh', overflow: 'auto' }}>
      {currentPath === '/home' ? <Header headerData={headerData} logo={MSLOGO} /> : ''}
      <div className='flex'>
        <div>
          {showSidebars && <LeftNavigation iconSize='fs-32 iconColor' tabButton={styles.tabButton} tabData={tabData} footerMain={styles.footerMain} headerData={headerData} logo={MSLOGO} />}
        </div>
        <div className='center' style={centerStyles}>
          <div>{children}</div>
        </div>
        <div>
          {showSidebars && currentPath === '/home' ? <RightNavigation /> : ''}
        </div>
      </div>
      <ButtomBar iconSize='fs-32 iconColor' tabButton={styles.tabButton} tabData={tabData} footerMain={styles.footerMain} />
    </div>
  );
};

export default Layout;