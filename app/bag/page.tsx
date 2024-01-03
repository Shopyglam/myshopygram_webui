import React from "react";
import SubHeader from "../../components/subheader/page";
import BagCard from "../../components/bag-card/page";
import { Metadata } from "next";

export const metadata: Metadata = {
    title: 'Bag page',
    description: 'This is bag page',
}

export default function Bag(){
    return(
        <>
        <SubHeader title="Bag"/>
        <BagCard/>
        </>
    )
}