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

export default function Header() {
  return (
    <div className='headerColor' >
      { <Box sx={{ flexGrow: 1 }}>
          <Toolbar>
            <Typography
              variant="h6"
              noWrap
              component="div"
              sx={{ display: { xs: "block", sm: "block" } }}
            >
              <img src="https://nonprod-shopy-assets.s3.ap-south-1.amazonaws.com/logo/Shopygram+final+logo+typo.png" className={style.logo} alt="logo" />
            </Typography>

            <Box sx={{ flexGrow: 1 }} />
            <IconButtons icons={<Badge badgeContent={17} color="error"><NotificationsIcon  style={{ color: "black" }}/></Badge>}/>
            <IconButtons icons={<BookmarkBorderOutlinedIcon  style={{ color: "black" }}/>}/>
            <IconButtons icons={<GridViewOutlinedIcon style={{ color: "black" }}/>}/>
          </Toolbar>
      </Box> }
    </div>
  );
}
