'use client'
import type { Metadata } from "next";
import "./../styles/global.css";
import { ThemeProvider } from "@mui/material/styles";
import theme from "../styles/theme";
import { siteMetadata } from "@/data/siteMetadata";
import ContentHeader from "@/components/Shared/content-header/page";
import grid from "../public/icons/grid-4.svg";
// import grid2 from "../public/icons/Category vector (1).svg";
// import wishlist from "../public/icons/Whislist.svg";
import vecter from "../public/icons/Vector (2).svg";
import HeartLike from "../public/icons/like.svg";
import { FONT_COLOR, FONT_FAMILY } from "@/core/constant" ;
import Head from "next/head";
import { ApolloProvider } from "@apollo/client";
// import {client }from "../appolloClient";
import shape1 from "../public/icons/shape (1).svg";
import shape4 from "../public/icons/shape (4).svg";
import Search from "../public/icons/Search.svg";
import Search2 from "../public/icons/Search.svg";
import home from "../public/icons/home-1.svg";
import home2 from "../public/icons/Home Vector (2).svg";
import bag1 from "../public/icons/bag vector (3).svg";
import profile from "../public/icons/Profile.svg";
import setting from "../public/icons/Settings (1).svg";
import styles from "../components/Shared/bottombar/style.module.css"
import { FooterPage } from "@/components/Pages/footer-page/page";
import BottomBar from "@/components/Shared/bottombar/page";
import Header from "@/components/Shared/header/page";
import { MSLOGO } from "../core/constant";
import { genPageMetadata } from "./seo";
import wishlist from '../public/icons/W-Whislist.svg'
import Categrory from '../public/icons/W-Categrory.svg'
import Like from '../public/icons/W-Like.svg'
import Bag from '../public/icons/W-Bag.svg'
import ShopygramLogo from "../public/icons/shopyglamLogo.svg";
import { useEffect, useState } from "react";
import client from "@/appolloClient";
// export const metadata: Metadata = genPageMetadata({
//   title: 'Home page',
//   description: 'page description',
// })

let headerData = [
  {
    value: "Categrory",
    selectedIcon:  Categrory.src,
    unselectedIcon: Categrory.src,
    path: "/categrory",
  },
  {
    value: "Like",
    selectedIcon: Like.src,
    unselectedIcon: Like.src,
    path: "myaccount/likes",
  },
  {
    value: "Wishlist",
    unselectedIcon: wishlist.src,
    selectedIcon: wishlist.src,
    path: "/myaccount/wishlist",
  },
  {
    value: "Bag",
    selectedIcon: Bag.src,
    unselectedIcon: Bag.src,
    path: "/bag",
  },
];

const tabData = [
  {
    value: "Home",
    selectedIcon: home2.src,
    unselectedIcon: home.src,
    path: "/",
  },
  {
    value: "Explore",
    selectedIcon: Search2.src,
    unselectedIcon: Search.src,
    path: "/search-explore",
  },
  {
    value: "Seller",
    selectedIcon: shape1.src,
    unselectedIcon: shape1.src,
    path: "/seller",
  },
  {
    value: "Bag",
    selectedIcon: bag1.src,
    unselectedIcon: vecter.src,
    path: "/bag",
  },
  {
    value: "Profile",
    selectedIcon: profile.src,
    unselectedIcon: shape4.src,
    path: "/myaccount",
  },
];

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [currentUrl, setCurrentUrl] = useState('');

  useEffect(() => {
    setCurrentUrl(window.location.pathname);
  }, []);
  // const currentUrl = window.location.href;
  console.log(currentUrl);
  
  return (
    <html lang="en">
      <Head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;500&display=swap"
        />
      </Head>
      <body style={{ fontFamily: FONT_FAMILY, color: FONT_COLOR }}>
        <ThemeProvider theme={theme}>
          <div className="header">
            <ContentHeader headerData={headerData}/>
          </div>
         { currentUrl == '/'? <div style={{marginBottom:'50px'}}>
          <Header headerData={headerData} logo={ShopygramLogo.src} />
          </div> : ''}
          <ApolloProvider client={client}>
          <main className="mainContent min-h-screen sm:w-full lg:w-4/5 m-auto">
            {children}
          </main>
          </ApolloProvider>
          <div className="p-9 footer">
            <FooterPage />
          </div>
          <BottomBar
            iconSize="fs-32 iconColor"
            tabButton={styles.tabButton}
            tabData={tabData}
            footerMain={styles.footerMain}
          />
        </ThemeProvider>
      </body>
    </html>
  );
}
