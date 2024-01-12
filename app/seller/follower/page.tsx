import React from "react";
import { Divider, Avatar, List, ListItem, ListItemAvatar, ListItemText } from '@mui/material';
import SubHeader from '../../../components/subheader/page';
import { followersPage } from "../../../core/constant";
import { Metadata } from "next";
export const metadata: Metadata = {
    title: 'Follower page',
    description: 'This is User Order Page',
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