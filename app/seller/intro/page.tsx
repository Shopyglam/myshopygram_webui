import React from "react";
import SubHeader from "../../../components/Shared/subheader/page";
import IntroSvg from "../../../public/icons/seller-graphic.svg";
import { BottomNavigation, Container } from "@mui/material";
import { MSButton } from "../../../components/Shared/button/page";
import { regSeller } from "../../../core/constant";
import { Metadata } from "next";
import { siteMetadata } from "@/data/siteMetadata";

const pageTitle = 'Intro Page';

export const metadata: Metadata = {
    metadataBase: new URL(siteMetadata.siteUrl),
    title: {
      default: `${pageTitle}` ,
      template: `%s | ${siteMetadata.title}`,
    },
}

export default function sellerIntro() {
  return (
    <>
      <SubHeader title={regSeller} />
      <Container maxWidth="sm">
        <img src={IntroSvg.src} alt="intro" width="80%" className="mt-5 mx-auto" />
      </Container>
      <BottomNavigation
        showLabels
      >
        <MSButton text="Register as a Seller" color="msSecondaryBgColor" className="position-absolute bottom-16 px-5 rounded-full" />
      </BottomNavigation>
    </>
  );
}
