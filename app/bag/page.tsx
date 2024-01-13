import React from "react";
import SubHeader from "../../components/subheader/page";
import BagCard from "../../components/bag-card/page";
import { Metadata } from "next";
import { siteMetadata } from "@/data/siteMetadata";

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