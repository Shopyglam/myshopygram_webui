'use client';
import React, { useState } from "react";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import IconButtons from "../icon-button/page";
import style from "../header/style.module.css";
import { useRouter } from "next/navigation";
import { WISHLIST, NOTIFICATION } from "../../core/routes";

interface HeaderProps {
  logo: string;
  headerData: HeaderData[];
  className?: string;
}
interface HeaderData {
  value: string;
  selectedIcon: string;
  unselectedIcon: string;
  path: string;
}

export default function Header(props: HeaderProps) {
  const [selectedIcon, setSelectedIcon] = useState<React.ReactNode>("");
  const router = useRouter();
  const handleIconChange = (newIcon: React.ReactNode) => {
    props?.headerData.map((x: HeaderData) => {
      if (newIcon === x.value) {
        router.push(x.path);
      }
    });
  };
  return (
    <div className="headerColor">
      <Box
        sx={{ flexGrow: 1, display: { xs: "block", sm: "block", lg: "none" } }}
      >
        <Toolbar>
          <Typography>
            <img src={props.logo} alt="logo" className={style.logo} />
          </Typography>
          <div className="absolute right-2" style={{ display: "contents" }}>
            <Box
              sx={{
                flexGrow: 1,
                display: "inline-flex",
                float: "right",
                justifyContent: "end",
              }}
            >
              {props.headerData.map((x: HeaderData) => (
                // <IconButtons
                //   key={x.value}
                //   iconName={selectedIcon === x.unselectedIcon ? x.selectedIcon : x.unselectedIcon}
                //   onClick={() => handleIconChange(x.value)}
                // />
                <div>
                  {x.value !== "Setting" ? (
                    <img
                      src={
                        selectedIcon === x.unselectedIcon
                          ? x.selectedIcon
                          : x.unselectedIcon
                      }
                      alt=""
                      width="25px"
                      style={{ height: "25px" }}
                      className="mx-2"
                      onClick={() => handleIconChange(x.value)}
                    />
                  ) : (
                    ""
                  )}
                </div>
              ))}
            </Box>
          </div>
        </Toolbar>
      </Box>
    </div>
  );
}
