import style from '../header/style.module.css'
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import IconButtons from '../icon-button/index';

interface HeaderProps {
  logo: string; // Assuming logo is a string, replace with the correct type
  headerData:any;
}
interface HeaderData {
  value: string;
  selectedIcon: React.ReactNode;
  unselectedIcon: React.ReactNode;
}

export default function Header(props:HeaderProps) {
  return (
    <div className='headerColor' >
      {<Box sx={{ flexGrow: 1, display: { xs: "block", sm: "block", lg: "none" } }} >
        <Toolbar>
          <Typography
            variant="h6"
            noWrap
            component="div"
          >
            <img src={props.logo} className={style.logo} alt="logo" />
          </Typography>
          <div className={style.headerIcons}>
             <Box sx={{ flexGrow: 1 }}>
            {props.headerData && props.headerData.map((x: HeaderData) => (
              <IconButtons iconName={x.unselectedIcon} key={x.value} />
            ))}
          </Box>
          </div>
          </Toolbar>
      </Box> }
    </div>
  );
}
