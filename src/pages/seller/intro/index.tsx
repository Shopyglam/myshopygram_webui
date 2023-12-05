import React from "react";
import SubHeader from "../../../component/subheader";
import IntroSvg from "../../../public/icons/seller-graphic.svg";
import { BottomNavigation, Container } from "@mui/material";
import { MSButton } from "../../../component/button";

export default function sellerIntro() {
  return (
    <>
      <SubHeader title="Register as a Seller" />
      <Container maxWidth="sm">
        <img
          src={IntroSvg.src}
          alt="intro"
          width="80%"
          className="mt-5 mx-auto"
        />
      </Container>
      <BottomNavigation showLabels>
        <MSButton
          text="Register as a Seller"
          color="msSecondaryBgColor"
          className="position-absolute bottom-16 px-5 rounded-full"
        />
      </BottomNavigation>
    </>
  );
}
