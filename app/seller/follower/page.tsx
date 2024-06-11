"use client";
import type { Metadata } from "next";
import {
  Divider,
  Avatar,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Button,
  Skeleton,
} from "@mui/material";
import SubHeader from "../../../components/Shared/subheader/page";
import styles from "../follower/styles.module.css";
import { followersPage } from "../../../core/constant";
import { siteMetadata } from "@/data/siteMetadata";
import { genPageMetadata } from "@/app/seo";
import { MSButton } from "@/components/Shared/button/page";
import { Seller_All_Follower_MUTATION } from "@/graphql/queries/sellerInfo";
import { useMutation, useQuery } from "@apollo/client";
import { useEffect, useState } from "react";
import { Seller_Follower_MUTATION } from "@/graphql/mutations/sellerInfo";
import client from "@/appolloClient";
import { sellerFollowers } from "@/services/sellerFollower";

const pageTitle = "Following page";

export const metadata: Metadata = genPageMetadata({
  title: pageTitle,
  description: "page description",
});

export default function Following() {
  const [isFollowing, setIsFollowing] = useState(false);
  const { loading, error, data } = useQuery(Seller_All_Follower_MUTATION);

  const [SellerfollowMutation] = useMutation(Seller_Follower_MUTATION, {
    client,
  });

  const handleFollowClick = (index: any) => {
    const updatedFollowersData = [...data?.findFollowes];
    updatedFollowersData[index].isFollowing =
      !updatedFollowersData[index].isFollowing;
  };

  if (loading || error) {
    return (
      <div>
        <SubHeader title={followersPage} />
        <div className="max-w-md mx-auto p-4 bg-white rounded-lg shadow">
          <div className="flex justify-between items-center mb-4">
            <Skeleton variant="text" width={100} height={30} />
            <Skeleton variant="text" width={50} height={30} />
          </div>
          <Divider />
          <div className="divide-y divide-gray-200">
            {Array.from(new Array(5)).map((_, index) => (
              <div key={index} className="flex items-center justify-between py-3">
                <div className="flex items-center">
                  <Skeleton variant="circular" width={40} height={40} />
                  <Skeleton variant="text" width={100} height={30} className="ml-3" />
                </div>
                <Skeleton variant="rectangular" width={80} height={30} />
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // if (error) {
  //   return (
  //     <div>
  //       <SubHeader title={followersPage} />
  //       <div className="max-w-md mx-auto p-4 bg-white rounded-lg shadow">
  //         <div className="flex justify-between items-center mb-4">
  //           <h2 className="text-xl font-semibold">Error</h2>
  //         </div>
  //         <Divider />
  //         <div className="py-4 text-red-500">
  //           Failed to load followers. Please try again later.
  //         </div>
  //       </div>
  //     </div>
  //   );
  // }

  return (
    <div>
      <SubHeader title={followersPage} />
      <div className="max-w-md mx-auto p-4 bg-white rounded-lg shadow">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">Followers</h2>
          <p className="textPirple">Close</p>
        </div>
        <Divider />
        <div className="divide-y divide-gray-200">
          {data?.findFollowes.map((follower: any, index: any) => (
            <div key={index} className="flex items-center justify-between py-3">
              <div className="flex items-center">
                <Avatar>{/* Add avatar content */}</Avatar>
                <span className="ml-3">{follower.username}</span>
              </div>
              <MSButton
                className={`bgPirple rounded-full ${styles.fbtn}`}
                onClick={() => handleFollowClick(index)}
                color="bgRedMaroon"
                text={follower.isFollowing ? "Following" : "Follow"}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
