import React from "react";
import { Divider, Avatar, List, ListItem, ListItemAvatar, ListItemText } from '@mui/material';
import SubHeader from '../../../components/subheader/page';
import { followersPage } from "../../../core/constant";
import { Metadata } from "next";
import { siteMetadata } from "@/data/siteMetadata";

const pageTitle = 'Follower';

export const metadata: Metadata = {
    metadataBase: new URL(siteMetadata.siteUrl),
    title: {
      default: `${pageTitle}` ,
      template: `%s | ${siteMetadata.title}`,
    },
}

let followerData = [
    {
        username: '@Shopygram.com',
        shopname: 'Shopygram',
        img: '/broken-image.jpg'
    },
    {
        username: '@Shopygram.com',
        shopname: 'Shopygram',
        img: '/broken-image.jpg'
    },
    {
        username: '@Shopygram.com',
        shopname: 'Shopygram',
        img: '/broken-image.jpg'
    },
    {
        username: '@Shopygram.com',
        shopname: 'Shopygram',
        img: '/broken-image.jpg'
    },
    {
        username: '@Shopygram.com',
        shopname: 'Shopygram',
        img: '/broken-image.jpg'
    }
]
export default function Follower() {
    return (
        <>
            <div>
                <SubHeader title={followersPage} />
                <div className='p-3 fs-14'>
                    <List >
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
                    <Divider />
                </div>
            </div>
        </>
    )
}