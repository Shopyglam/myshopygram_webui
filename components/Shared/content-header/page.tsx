"use client";
import { Avatar, Box, Grid } from "@mui/material";
import React, { useState } from "react";

import ShopygramLogo from "../../../public/icons/shopyglamLogo.svg";
import LeftNavigations from "../../components/left-navigation/LeftNavigation.module.css";
import styles from "./style.module.css";
import { useRouter } from "next/navigation";
import nitification2 from "../../../public/icons/shape (3).svg";
import Shape from "../../../public/icons/shape (1).svg";
import Adrress from "../../../public/icons/Address vector.png";
import Searchs from "../../Pages/search/page";
import Menu from "@/components/Shared/menu";
import { useIsMobile } from "@/core/constant";
import { useQuery } from "@apollo/client";
import { Get_Search_Data } from "@/graphql/queries/search";
import { MY_ACCOUNT } from "@/core/routes";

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
  const isMobile = useIsMobile();

  if (isMobile) {
    return null; // Don't render the component if it's a mobile device
  }

  /// call api
  // let search = 'abcd'
  // const { loading, error, data } = useQuery(Get_Search_Data, {
  //   variables: { search },
  // });
  // console.log(data);
 function goToProfile(){
    router.push(MY_ACCOUNT)
  }

  return (
    <>
      <div style={{ marginBottom: "120px" }}>
        <header
          className={`bg-black p-1 ${styles.feedHeader} fixed top-0 w-full z-50`}
        >
          <div
            className={`mx-auto flex justify-between ${styles.headerContent} md:mx-10 `}
          >
            <div className="flex items-center space-x-4" onClick={goToProfile}>
              <span className="font-bold text-xl" >
                <img
                  src={ShopygramLogo.src}
                  alt=""
                  className={`mx-2 ${styles.logo} !mb-2`}
                  
                />
              </span>
            </div>
            <div className={`flex-1 mx-6 ${styles.searchInput}`}>
              <div className="relative">
                <Searchs
                  text="Search..."
                  size="large"
                  className={`w-full rounded-full bg-white mt-3 ml-3 `}
                />
              </div>
            </div>
            <div className="flex items-center space-x-auto" style={{color:'white'}}>
              {props.headerData.map((x: HeaderData) => (
                <div key={x.value} >
                  {x.value !== "Setting" ? (
                    <img
                      src={
                        selectedIcon === x.unselectedIcon
                          ? x.selectedIcon
                          : x.unselectedIcon
                      }
                      alt=""
                      width="25px"
                      style={{ height: "25px",color:'white'}}
                      className="md:mx-3 lg:mx-5 xl:mx-7"
                      onClick={() => handleIconChange(x.value)}
                    />
                  ) : (
                    ""
                  )}
                </div>
              ))}
              <Avatar></Avatar>
              <span className={`md:mx-2 lg:mx-3 xl:mx-3 ${styles.UserName}`}>
                Nifa Jha
              </span>

              <Menu settingDatas={settingData} />
            </div>
          </div>
        </header>
      </div>
    </>
  );
}
function goToProfile() {
  throw new Error("Function not implemented.");
}

