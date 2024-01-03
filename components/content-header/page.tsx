// 'use client';
import { Box, Grid } from "@mui/material";
import React, { useState } from "react";
import Searchs from "../search/page";
import ShopygramLogo from "../../public/icons/Shopygram logo (1).svg";
import LeftNavigations from "../../components/left-navigation/LeftNavigation.module.css";
import styles from "../../components/content-header/style.module.css";
import { useRouter } from "next/navigation";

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

export default function ContentHeader(props: any) {
  const [selectedIcon, setSelectedIcon] = useState<React.ReactNode>("");
  const router: any = useRouter();
  const currentPath = router.pathname;
  console.log(currentPath);

  const handleIconChange = (newIcon: React.ReactNode) => {
    props?.headerData?.map((x: HeaderData) => {
      if (newIcon === x.value) {
        router.push(x.path);
      }
    });
  };

  return (
    <>
      <div
        className={`${LeftNavigations.mobileDrawer} ${styles.feedHeader} rounded-md p-2 bg-blue-100 mt-2`}
      >
        <Grid container spacing={1}>
          <Grid xs={currentPath === "/post-detail" ? 9 : 12}>
            <Grid container spacing={2}>
              <Grid item xs={2}>
                <img src={ShopygramLogo.src} alt="" className="w-full h-full" />
              </Grid>
              <Grid item xs={10}>
                <Searchs
                  text="Search..."
                  size="large"
                  className="w-full rounded-full bg-white mt-2"
                />
              </Grid>
            </Grid>
          </Grid>
          <Grid xs={3} className="mt-3">
            {currentPath == "/post-detail" ? (
              <div
                className="absolute right-2 "
                style={{ display: "contents" }}
              >
                <Box
                  sx={{
                    flexGrow: 1,
                    display: "inline-flex",
                    float: "right",
                    justifyContent: "end",
                  }}
                >
                  {props.headerData.map((x: HeaderData) => (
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
            ) : (
              ""
            )}
          </Grid>
        </Grid>
      </div>
    </>
  );
}
