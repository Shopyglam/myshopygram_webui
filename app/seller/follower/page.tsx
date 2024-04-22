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

const followersData = [
  { username: "The Fancy la..", isFollowing: true },
  { username: "Salwa Kurti", isFollowing: false },
  { username: "Adornments...", isFollowing: false },
  { username: "Tip Top", isFollowing: false },
  { username: "Usman Usta...", isFollowing: false },
  // Add more user data as needed
];

export default function Following() {
  const [isFollowing, setIsFollowing] = useState(false);
  // Seller_All_Follower_MUTATION
  const { loading, error, data } = useQuery(Seller_All_Follower_MUTATION);
  console.log(data?.findFollowes);

  // // call following api post api
  const [SellerfollowMutation] = useMutation(Seller_Follower_MUTATION, {
    client,
  });
  const handleFollowClick = (index: any) => {
    // Create a copy of the followersData array
    const updatedFollowersData = [...followersData];
    // Toggle the isFollowing status of the clicked follower
    updatedFollowersData[index].isFollowing =
      !updatedFollowersData[index].isFollowing;
    // Update the followersData state with the modified array
    // setFollowersData(updatedFollowersData);

    // Perform any other actions you want to do when a follow button is clicked,
    // such as making an API call to update the follow status on the server.
  };

  return (
    <div>
      <SubHeader title={followersPage} />

      <div className="max-w-md mx-auto p-4 bg-white rounded-lg shadow">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">Followers</h2>
          <p className="textPirple">Close</p>
        </div>
        <hr />
        <div className="divide-y divide-gray-200">
          {followersData.map((follower, index) => (
            <div key={index} className="flex items-center justify-between py-3">
              <div className="flex items-center">
                <Avatar>{/* Add avatar content */}</Avatar>
                <span className="ml-3">{follower.username}</span>
              </div>
              <MSButton
                className={`bgPirple rounded-full ${styles.fbtn}`}
                onClick={() => handleFollowClick(index)}
                text={follower.isFollowing ? "Following" : "Follow"}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
