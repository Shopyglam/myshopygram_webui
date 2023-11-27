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
import { myAccountPage } from '../../data/accountNavigation';
import { settingPage } from '../../data/accountNavigation';
import style from './style.module.css';
import { styled } from '@mui/material/styles';
import MuiAccordion, { AccordionProps } from '@mui/material/Accordion';
import { useRouter } from 'next/navigation';
import { BottomDrawer } from '../../component/drawar';
import { USER_ORDER, USER_ADDRESS, USER_PAYMENT, ABOUT_US, CONTACT_US,
         FOLLOWING, LIKES, WISHLIST, USER_PROFILE } from '../../core/routes';

const Accordion = styled((props: AccordionProps) => (
    <MuiAccordion disableGutters elevation={0} square {...props} />
))(({ theme }) => ({
    border: `none ${theme.palette.divider}`,
    '&:not(:last-child)': {
        borderBottom: 0,
    },
    '&:before': {
        display: 'none',
    },
}));

type Page = {
    name: string;
};

export default function MyAccount() {
    const router = useRouter();
    const navigate = (path: string) => {
        router.push(path);
    };

    const onEditProfile = () => {
        router.push(USER_PROFILE)
    };

    const goToAccountPages = (page: Page) => {
        switch (page.name) {
            case 'Orders':
                router.push(USER_ORDER);
                break;
            case 'Address':
                router.push(USER_ADDRESS);
                break;
            case 'Payments':
                router.push(USER_PAYMENT);
                break;
            case 'About Us':
                router.push(ABOUT_US);
                break;
            case 'Contact Us':
                router.push(CONTACT_US);
                break;
            default:
        }
    };
    return (
        <div>
            <h2 className={style.header}>My Account</h2>
            <div>
                <Box sx={{ flexGrow: 2 }}>
                    <Grid container className={style.topMenu}>
                        <Grid xs>
                            <Avatar className={style.avatar} src="/broken-image.jpg" />
                        </Grid>
                        <Grid xs onClick={() => navigate(FOLLOWING)} className='cursor-pointer'>
                            <strong>{'2'}</strong>
                            <br />
                            <strong>Following</strong>
                        </Grid>
                        <Grid xs onClick={() => navigate(LIKES)} className='cursor-pointer'>
                            <strong>{'2'}</strong>
                            <br />
                            <strong>Likes</strong>
                        </Grid>
                        <Grid xs onClick={() => navigate(WISHLIST)} className='cursor-pointer'>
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
                            <ModeEditOutlineOutlinedIcon className="cursor-pointer"/>
                        </Grid>
                    </Grid>
                </Box>
            </div>
            <List className={style.dividers} component="nav" aria-label="account folders">
                {myAccountPage.map((pages, index) => (
                    <div key={index}>
                        <ListItem button divider className={style.buttons}>
                            <ListItemText primary={pages.name} onClick={() => goToAccountPages(pages)} />
                            <ChevronRightIcon className={style.iconSize} />
                        </ListItem>

                    </div>
                ))}
            </List>
            <List className={style.dividers} component="nav" aria-label="account folders">
                <ListItem button divider className={style.buttons}>
                    <ListItemText primary={<BottomDrawer buttonName='Setting' data={settingPage} />}/>
                    <ChevronRightIcon className={style.iconSize} />
                </ListItem>
            </List>
        </div>
    );
}