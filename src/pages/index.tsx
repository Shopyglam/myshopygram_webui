import 'bootstrap/dist/css/bootstrap.css'
import Header from '../shared/header';
import ButtomBar from '../shared/bottombar';
import styles from '../shared/bottombar.module.css'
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
import Logins from './login';
import { Playball } from '@next/font/google'
const play = Playball({
  subsets: ['latin'],
  weight: '400',
})
const Home: React.FC = () => {
  <div></div>
  const tabData = [
    {
      value: 'recents',
      selectedIcon: <HouseIcon className={styles.iconSize} />,
      unselectedIcon: <HouseOutlinedIcon className={styles.iconSize} />,
    },
    {
      value: 'favorites',
      selectedIcon: <SearchIcon className={styles.iconSize} />,
      unselectedIcon: <SearchOutlinedIcon className={styles.iconSize} />,
    },
    {
      value: 'nearby',
      selectedIcon: <AddCircleIcon className={styles.iconSize} />,
      unselectedIcon: <AddCircleOutlineOutlinedIcon className={styles.iconSize} />,
    },
    {
      value: 'bag',
      selectedIcon: <ShoppingBagIcon className={styles.iconSize} />,
      unselectedIcon: <ShoppingBagOutlinedIcon className={styles.iconSize} />,
    },
    {
      value: 'profile',
      selectedIcon: <AccountCircleIcon className={styles.iconSize} />,
      unselectedIcon: <AccountCircleOutlinedIcon className={styles.iconSize} />,
    },
  ];
  
    return <div>
      <Header/>
      {/* <Logins/> */}
      <ButtomBar iconSize={styles.iconSize} tabButton={styles.tabButton} tabData={tabData} footerMain={styles.footerMain}/>
    </div>
  };
  
  export default Home;