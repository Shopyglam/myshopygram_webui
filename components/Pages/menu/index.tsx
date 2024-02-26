import * as React from "react";
import Box from "@mui/material/Box";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import ListItemIcon from "@mui/material/ListItemIcon";
import Menu_bar from "../../../public/icons/W-Menu.svg";
import Divider from "@mui/material/Divider";
import { useRouter } from "next/navigation";

export default function AccountMenu(props: any) {
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);
  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };
  const router = useRouter();
  const handleClose = (x?: any) => {
    setAnchorEl(null);
    switch (x?.target?.innerText) {
      case "Orders":
        router.push("/myaccount/user-orders");
        break;
      case "Address":
        router.push("/myaccount/address/list");
        break;
      case "Payments":
        router.push("/myaccount/user-payment");
        break;
      case "Notification":
        router.push("/notification");
        break;
      case "Seller Login":
        router.push("/notification");
        break;
      case "Settings":
        router.push("/Settings");
        break;
      // Add more cases for other menu items as needed
      default:
        break;
    }
  };
  return (
    <React.Fragment>
      <Box sx={{ display: "flex", alignItems: "center", textAlign: "center" }}>
        <img
          src={Menu_bar.src}
          alt=""
          className={`ml-4`}
          onClick={handleClick}
          height="30px"
          width="30px"
        />
      </Box>
      <Menu
    
        anchorEl={anchorEl}
        id="account-menu"
        open={open}
        onClose={handleClose}
        onClick={handleClose}
        PaperProps={{
          elevation: 0,
          sx: {
            overflow: "visible",
            filter: "drop-shadow(0px 2px 8px rgba(0,0,0,0.32))",
            mt: 1.5,
            "& .MuiAvatar-root": {
              width: 32,
              height: 32,
              ml: -0.5,
              mr: 1,
            },
            "&::before": {
              content: '""',
              display: "block",
              position: "absolute",
              top: 0,
              right: 14,
              width: 10,
              height: 10,
              bgcolor: "background.paper",
              transform: "translateY(-50%) rotate(45deg)",
              zIndex: 0,
            },
          },
        }}
        transformOrigin={{ horizontal: "right", vertical: "top" }}
        anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
      >
        {props.settingDatas.map((x: any) => (
          <div key={x.path} className="w-52">
            <MenuItem onClick={() => handleClose(x.path)} className="m-2">
              {x.value}
            </MenuItem>
            <Divider />
          </div>
        ))}
      </Menu>
    </React.Fragment>
  );
}
