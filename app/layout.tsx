// 'use client'
import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@mui/material/styles";
import theme from "../styles/theme";
import { siteMetadata } from "@/data/siteMetadata";
import ContentHeader from "@/components/Shared/content-header/page";
import grid from "../public/icons/grid-4.svg";
import grid2 from "../public/icons/Category vector (1).svg";
import wishlist from "../public/icons/Whislist.svg";
import vecter from "../public/icons/Vector (2).svg";
import HeartLike from "../public/icons/like.svg";
import { FONT_COLOR, FONT_FAMILY } from "@/core/constant";
import Head from "next/head";
import { ApolloProvider } from "@apollo/client";
import client from "../appolloClient";
import ButtomBar from "@/components/Shared/bottombar/page";
import shape1 from "../public/icons/shape (1).svg";
import nitification2 from "../public/icons/shape (3).svg";
import shape4 from "../public/icons/shape (4).svg";
import nitification from "../public/icons/Fill notification.svg";
import Search from "../public/icons/Search.svg";
import Search2 from "../public/icons/Search.svg";
import home from "../public/icons/home-1.svg";
import home2 from "../public/icons/Home Vector (2).svg";
import wishlist2 from "../public/icons/Fill Wishlist (1).svg";
import bag1 from "../public/icons/bag vector (3).svg";
import profile from "../public/icons/Profile.svg";
import setting from "../public/icons/Settings (1).svg";
import styles from "../components/Shared/bottombar/style.module.css"
import { FooterPage } from "@/components/Pages/footer-page/page";
// import styles from "../components/bottombar/style.module.css";
import Header from "@/components/Shared/header/page";
import { MSLOGO } from "../core/constant";

export const metadata: Metadata = {
  metadataBase: new URL(siteMetadata.siteUrl),
  title: {
    default: `${siteMetadata.title}`,
    template: `%s | ${siteMetadata.title}`,
  },
  description: siteMetadata.description,
  openGraph: {
    title: siteMetadata.title,
    description: siteMetadata.description,
    url: "./",
    siteName: siteMetadata.title,
    images: [siteMetadata.socialBanner],
    locale: "en_US",
    type: "website",
  },
  alternates: {
    canonical: "./",
    types: {
      "application/rss+xml": `${siteMetadata.siteUrl}/feed.xml`,
    },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  twitter: {
    title: siteMetadata.title,
    card: "summary_large_image",
    images: [siteMetadata.socialBanner],
  },
};

let headerData = [
  {
    value: "Categrory",
    selectedIcon: grid2.src,
    unselectedIcon: grid.src,
    path: "/categrory",
  },
  {
    value: "Like",
    selectedIcon: HeartLike.src,
    unselectedIcon: HeartLike.src,
    path: "/like",
  },
  {
    value: "Wishlist",
    unselectedIcon: wishlist.src,
    selectedIcon: wishlist.src,
    path: "/myaccount/wishlist",
  },
  {
    value: "Bag",
    selectedIcon: vecter.src,
    unselectedIcon: vecter.src,
    path: "/bag",
  },
];

const tabData = [
  {
    value: "Home",
    selectedIcon: home2.src,
    unselectedIcon: home.src,
    path: "/home",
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
            <ContentHeader headerData={headerData} />
          </div>
          <Header headerData={headerData} logo={MSLOGO} />
          {/* <ApolloProvider client={client}> */}
          <main className="mainContent min-h-screen w-4/5 m-auto" style={{padding:'10% 0px 12% 0px'}}>
            {children}
          </main>
          {/* </ApolloProvider> */}
          <div className="p-9 px-36 footer">
            <FooterPage />
          </div>
          <ButtomBar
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
