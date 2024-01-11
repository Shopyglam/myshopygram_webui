import React from "react";
import SubHeader from "../../../components/subheader/page";
import IntroSvg from "../../../public/icons/seller-graphic.svg";
import { BottomNavigation, Container } from "@mui/material";
import { MSButton } from "../../../components/button/page";
import { regSeller } from "../../../core/constant";
import { Metadata } from "next";
export const metadata: Metadata = {
  title: 'Intro page',
  description: 'This is User Order Page',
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
