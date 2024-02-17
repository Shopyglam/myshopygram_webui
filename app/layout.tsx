// 'use client'
import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@mui/material/styles";
import theme from "../styles/theme";
import { siteMetadata } from "@/data/siteMetadata";
import ContentHeader from "@/components/content-header/page";
import grid from "../public/icons/grid-4.svg";
import grid2 from "../public/icons/Category vector (1).svg";
import wishlist from "../public/icons/Whislist.svg";
import vecter from "../public/icons/Vector (2).svg";
import HeartLike from "../public/icons/like.svg";
import { FooterPage } from "@/components/footer-page/page";
import { FONT_COLOR, FONT_FAMILY } from "@/core/constant";
import Head from "next/head";
import { ApolloProvider } from "@apollo/client";
import client from "../appolloClient";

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
          {/* <ApolloProvider client={client}> */}
          <main className='mainContent min-h-screen w-4/5 m-auto'>{children}</main>
          {/* </ApolloProvider> */}
          <div  className="p-9 px-36 footer">
            <FooterPage />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
