import * as React from 'react';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import Divider from '@mui/material/Divider';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import Avatar from '@mui/material/Avatar';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import ModeEditOutlineOutlinedIcon from '@mui/icons-material/ModeEditOutlineOutlined';
import styles from './myAccount.module.css'

export default function MyAccount() {
    return (
        <div>
            <h2 className={styles.header}>My Account</h2>
            <div>
                <Box sx={{ flexGrow: 2 }}>
                    <Grid container className={styles.topMenu}>
                        <Grid xs>
                            <Avatar className={styles.avatar} src="/broken-image.jpg" />
                        </Grid>
                        <Grid xs>
                            <strong>{'2'}</strong>
                            <br />
                            <strong>Following</strong>
                        </Grid>
                        <Grid xs>
                            <strong>{'2'}</strong>
                            <br />
                            <strong>Likes</strong>
                        </Grid>
                        <Grid xs>
                            <strong>{'2'}</strong>
                            <br />
                            <strong>Wishlist</strong>
                        </Grid>
                    </Grid>
                </Box>
            </div>
            <div>
                <Box >
                    <Grid container className={styles.userName}>
                        <Grid xs={10.9}>
                            <strong>MYShopygram</strong>
                            <br />
                            <Typography variant="body2" gutterBottom className={styles.topography}>
                                MyShopygram@gmail.com
                                <br />
                                9096949202
                            </Typography>
                        </Grid>
                        <Grid xs={1.1} className={styles.topMenu}>
                            <ModeEditOutlineOutlinedIcon />
                        </Grid>
                    </Grid>
                </Box>
            </div>
            <List className={styles.dividers} component="nav" aria-label="account folders">
                <ListItem button divider className={styles.buttons}>
                    <ListItemText primary="Orders" />
                    <ChevronRightIcon className={styles.iconSize} />
                </ListItem>
                <ListItem button className={styles.buttons}>
                    <ListItemText primary="Address" />
                    <ChevronRightIcon className={styles.iconSize} />
                </ListItem>
                <Divider light />
                <ListItem button className={styles.buttons}>
                    <ListItemText primary="Payments" />
                    <ChevronRightIcon className={styles.iconSize} />
                </ListItem>
                <Divider light />
                <ListItem button className={styles.buttons}>
                    <ListItemText primary="About Us" />
                    <ChevronRightIcon className={styles.iconSize} />
                </ListItem>
                <Divider light />
                <ListItem button className={styles.buttons}>
                    <ListItemText primary="Contact Us" />
                    <ChevronRightIcon className={styles.iconSize} />
                </ListItem>
                <Divider light />
                <ListItem button className={styles.buttons}>
                    <ListItemText primary="Setting" />
                    <ChevronRightIcon className={styles.iconSize} />
                </ListItem>
                <Divider light />
            </List>
        </div>
    );
}