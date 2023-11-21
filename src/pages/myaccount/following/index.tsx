import { Divider, Avatar, List, ListItem, ListItemAvatar, ListItemText } from '@mui/material';
import SubHeader from '../../../component/subheader';
import styles from '../user/following.module.css';

const handleBackClick = () => {
}

export default function Following() {
    return (
        <div>
            <SubHeader title='Following' onBackClick={handleBackClick} />
            <div className='px-4 overflow-auto max-h-screen pt-14'>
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