import * as React from 'react';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import Avatar from '@mui/material/Avatar';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import ModeEditOutlineOutlinedIcon from '@mui/icons-material/ModeEditOutlineOutlined';
import { myAccountPage } from '../../data/accountNavigations'
import style from './style.module.css'

const gotToFollowing = () => {
};
const gotToLikes = () => {
};
const gotToWishlist = () => {
};
const onEditProfile = () => {
};
  
export default function MyAccount() {
    return (
        <div>
            <h2 className={style.header}>My Account</h2>
            <div>
                <Box sx={{ flexGrow: 2 }}>
                    <Grid container className={style.topMenu}>
                        <Grid xs>
                            <Avatar className={style.avatar} src="/broken-image.jpg" />
                        </Grid>
                        <Grid xs onClick={gotToFollowing} className='cursor-pointer'>
                            <strong>{'2'}</strong>
                            <br />
                            <strong>Following</strong>
                        </Grid>
                        <Grid xs onClick={gotToLikes} className='cursor-pointer'>
                            <strong>{'2'}</strong>
                            <br />
                            <strong>Likes</strong>
                        </Grid>
                        <Grid xs onClick={gotToWishlist} className='cursor-pointer'>
                            <strong>{'2'}</strong>
                            <br />
                            <strong>Wishlist</strong>
                        </Grid>
                    </Grid>
                </Box>
            </div>
            <div>
                <Box >
                    <Grid container className={style.userName}>
                        <Grid xs={10.9}>
                            <strong>MYShopygram</strong>
                            <br />
                            <Typography variant="body2" gutterBottom className={style.topography}>
                                MyShopygram@gmail.com
                                <br />
                                9096949202
                            </Typography>
                        </Grid>
                        <Grid onClick={onEditProfile} xs={1.1} className={style.topMenu}>
                            <ModeEditOutlineOutlinedIcon/>
                        </Grid>
                    </Grid>
                </Box>
            </div>
            <List className={style.dividers} component="nav" aria-label="account folders">
                {myAccountPage.map((page, index) => (
                    <div key={index}>
                        <ListItem button divider className={style.buttons}>
                            <ListItemText primary={page.name} />
                            <ChevronRightIcon className={style.iconSize} />
                        </ListItem>
                        {/* {index < myAccountPages.length - 1 && <Divider light />} */}
                    </div>
                ))}
            </List>
        </div>
    );
}