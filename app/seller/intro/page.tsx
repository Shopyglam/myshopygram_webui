import React from "react";
import { Metadata } from "next";
import SellerIntroduction from "@/components/Pages/seller/sellerIntroduction/page";
import { genPageMetadata } from "@/app/seo";

const pageTitle = 'Intro Page';

export const metadata: Metadata = genPageMetadata({
  title: pageTitle,
  description: 'page description',
})

export default function sellerIntro() {
  return (
    <div>
      <SellerIntroduction />
    </div>
  );
}
