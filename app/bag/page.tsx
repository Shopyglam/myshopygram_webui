import React from "react";
import { Metadata } from "next";
import { siteMetadata } from "@/data/siteMetadata";
import SubHeader from "@/components/Shared/subheader/page";
import BagCard from "@/components/Shared/bag-card/page";
import { genPageMetadata } from "../seo";

const pageTitle = 'Bag Page';

export const metadata: Metadata = genPageMetadata({
    title: pageTitle,
    description: 'page description',
})

export default function Bag(){
    return(
        <>
        <SubHeader title="Bag"/>
        <BagCard/>
        </>
    )
}