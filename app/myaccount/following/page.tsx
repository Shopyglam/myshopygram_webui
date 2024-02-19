import type { Metadata } from 'next'
import { Divider, Avatar, List, ListItem, ListItemAvatar, ListItemText } from '@mui/material';
import SubHeader from '../../../components/Shared/subheader/page';
import styles from '../user/following.module.css';
import {followingPage} from '../../../core/constant'
import { siteMetadata } from '@/data/siteMetadata';

const pageTitle = 'Following page';

export const metadata: Metadata = {
    metadataBase: new URL(siteMetadata.siteUrl),
    title: {
      default: `${pageTitle}` ,
      template: `%s | ${siteMetadata.title}`,
    },
}

export default function Following() {
    return (
        <div>
            <SubHeader title={followingPage}/>
            <div className='p-3 fs-14'>
                <List className='p-0'>
                    <ListItem className='ml-2 '>
                        <ListItemAvatar>
                            <Avatar src="/broken-image.jpg" />
                        </ListItemAvatar>
                        <ListItemText primary="Shopygram" secondary="@Shopygram.com" />
                    </ListItem>
                </List>
                <Divider />
            </div>
        </div>
    )
}