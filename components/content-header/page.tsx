"use client";
import { Box, Grid } from "@mui/material";
import React, { useState } from "react";
import Searchs from "../../components/search/page";
import ShopygramLogo from "../../public/icons/Shopygram logo (1).svg";
import LeftNavigations from "../../components/left-navigation/LeftNavigation.module.css";
import styles from "../../components/content-header/style.module.css";
import { useRouter } from "next/navigation";
// import Menu from "../menu";
import nitification2 from "../../public/icons/shape (3).svg";
import Shape from "../../public/icons/shape (1).svg";
import Adrress from "../../public/icons/Address vector.png";
import Menu from "../menu";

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

let settingData = [
  {
    value: "Orders",
    selectedIcon: Adrress.src,
    path: "/myaccount/user-orders",
  },
  {
    value: "Address",
    selectedIcon: Adrress.src,
    path: "/myaccount/address/list",
  },
  {
    value: "Payments",
    selectedIcon: Adrress.src,
    path: "/myaccount/user-payment",
  },
  {
    value: "Notification",
    selectedIcon: nitification2.src,
    path: "/Notification",
  },
  {
    value: "Seller Login",
    selectedIcon: Shape.src,
    path: "/SellerLogin",
  },
  {
    value: "Settings",
    selectedIcon: Adrress.src,
    path: "/Settings",
  },
];

export default function ContentHeader(props: any) {
  const [selectedIcon, setSelectedIcon] = useState<React.ReactNode>("");
  const [menuOpens, setMenuOpens] = React.useState<any>(false);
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
        className={` ${styles.feedHeader} mb-4 rounded-md p-2 bg-blue-100`}
      >
        <Grid container spacing={1} className="pt-1.5 px-36">
          <Grid xs={5.5}>
            <Grid container spacing={2}>
              <Grid item xs={4.5}>
                <img
                  src={ShopygramLogo.src}
                  alt=""
                  className={`w-full h-full mx-2 ${styles.logo}`}
                />
              </Grid>
              <Grid item xs={7.5} className={`${styles.my_element}`}>
                <Searchs
                  text="Search..."
                  size="large"
                  className= {`w-full rounded-full bg-white mt-3 ml-3 ${styles.searchInput}`}
                />
              </Grid>
            </Grid>
          </Grid>
          <Grid xs={6.5} className="mt-4">
            <div className="absolute right-2 " style={{ display: "contents" }}>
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
                        width="24px"
                        style={{ height: "23px" }}
                        className="mx-7"
                        onClick={() => handleIconChange(x.value)}
                      />
                    ) : (
                      ""
                    )}
                  </div>
                ))}
                <img
                  src="https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/27_16977812634956_shopygram_image.webp"
                  alt=""
                  className={styles.user_profile}
                />
                <div style={{ display: "block" }} className="ml-2">
                  <h5 className="font-medium fs-16" style={{lineHeight: '10px'}}>abdulhashim</h5>
                  <span className="fs-11 text-center mb-2 ml-1">ssss@gmail.com</span>
                </div>
                <div className="relative bottom-1 ml-10">
                  <Menu settingDatas={settingData} />
                </div>
              </Box>
            </div>
          </Grid>
        </Grid>
      </div>
    </>
  );
}
