import React from "react";
import { Metadata } from "next";
import { siteMetadata } from "@/data/siteMetadata";
import SubHeader from "@/components/Shared/subheader/page";
import BagCard from "@/components/Pages/bag-card/page";

const pageTitle = 'Bag Page';

export const metadata: Metadata = {
    metadataBase: new URL(siteMetadata.siteUrl),
    title: {
      default: `${pageTitle}` ,
      template: `%s | ${siteMetadata.title}`,
    },
}

export default function Bag(){
    return(
        <>
        <SubHeader title="Bag"/>
        <BagCard/>
        </>
    )
}