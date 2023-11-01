import style from './header.module.css'
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import Badge from "@mui/material/Badge";
import NotificationsIcon from "@mui/icons-material/Notifications";
import BookmarkBorderOutlinedIcon from "@mui/icons-material/BookmarkBorderOutlined";
import GridViewOutlinedIcon from "@mui/icons-material/GridViewOutlined";
import IconButtons from '../component/icon-button';

export default function Header(props:any) {
  return (
    <div className='headerColor' >
      { <Box sx={{ flexGrow: 1,display: { xs: "block", sm: "none",lg:"none" } }} >
          <Toolbar>
            <Typography
              variant="h6"
              noWrap
              component="div"
            >
              <img src={props.logo} className={style.logo} alt="logo" />
            </Typography>

            <Box sx={{ flexGrow: 1 }} />
            {props.headerData.map((x:any)=>(
              <IconButtons icons={x.unselectedIcon}  key={x.value}/>
            ))}
          </Toolbar>
      </Box> }
    </div>
  );
}
