import React from "react";
import MasonryImageList from "../../../components/Shared/post-cards/page";
import SubHeader from "../../../components/Shared/subheader/page";
import { likesPage } from "../../../core/constant";
import { Metadata } from "next";
import { siteMetadata } from "@/data/siteMetadata";
import { genPageMetadata } from "@/app/seo";
import Swipers from "@/components/Shared/swipers/page";

const pageTitle = "Like page";

export const metadata: Metadata = genPageMetadata({
  title: pageTitle,
  description: "page description",
});

export default function LikesPage() {
  const itemData = [
    {
      postmedias: [
        {
          media:
            "https://images.unsplash.com/photo-1566438480900-0609be27a4be?q=80&w=1894&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
          mediaType: 2,
          postId: 9,
          userId: 7,
        },
      ],
      caption: "Storage",
      id: 10,
    },
    {
      postmedias: [
        {
          media:
            "https://images.unsplash.com/photo-1566438480900-0609be27a4be?q=80&w=1894&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
          mediaType: 2,
          postId: 9,
          userId: 7,
        },
      ],
      caption: "Storage",
      id: 10,
    },
    {
      postmedias: [
        {
          media:
            "https://images.unsplash.com/photo-1566438480900-0609be27a4be?q=80&w=1894&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
          mediaType: 2,
          postId: 9,
          userId: 7,
        },
      ],
      caption: "Storage",
      id: 10,
    },
    {
      postmedias: [
        {
          media:
            "https://images.unsplash.com/photo-1566438480900-0609be27a4be?q=80&w=1894&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
          mediaType: 2,
          postId: 9,
          userId: 7,
        },
      ],
      caption: "Storage",
      id: 10,
    },
  ];
  return (
    <>
      <SubHeader title={likesPage} />
      <Swipers imagesList={itemData} />
      {/* <MasonryImageList imagesList={itemData}/> */}
    </>
  );
}
