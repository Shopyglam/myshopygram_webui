import React from "react";
import { Metadata } from "next";
import { siteMetadata } from "@/data/siteMetadata";
import SellerIntroduction from "@/components/Pages/seller/sellerIntroduction/page";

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
    <div>
      <SellerIntroduction />
    </div>
  );
}
