import React from "react";
import { Divider, Avatar, List, ListItem, ListItemAvatar, ListItemText } from '@mui/material';
import SubHeader from '../../../components/Shared/subheader/page';
import { followersPage } from "../../../core/constant";
import { Metadata } from "next";
import { siteMetadata } from "@/data/siteMetadata";
import { genPageMetadata } from "@/app/seo";

const pageTitle = 'Follower';

export const metadata: Metadata = genPageMetadata({
    title: pageTitle,
    description: 'page description',
  })

let followerData = [
    {
        username: '@shopyglam.com',
        shopname: 'shopyglam',
        img: '/broken-image.jpg'
    },
    {
        username: '@shopyglam.com',
        shopname: 'shopyglam',
        img: '/broken-image.jpg'
    },
    {
        username: '@shopyglam.com',
        shopname: 'shopyglam',
        img: '/broken-image.jpg'
    },
    {
        username: '@shopyglam.com',
        shopname: 'shopyglam',
        img: '/broken-image.jpg'
    },
    {
        username: '@shopyglam.com',
        shopname: 'shopyglam',
        img: '/broken-image.jpg'
    }
]
export default function Follower() {
    return (
        <>
            <div>
                <SubHeader title={followersPage} />
                <div className='p-3 fs-14'>
                    <List className="p-0">
                        <div>
                            {followerData.map((x) => (
                                <ListItem className='ml-2 border-b'>
                                    <ListItemAvatar>
                                        <Avatar src={x.img} />
                                    </ListItemAvatar>
                                    <ListItemText primary={x.shopname} secondary={x.username} />
                                </ListItem>
                            ))}
                        </div>
                    </List>
                </div>
            </div>
        </>
    )
}