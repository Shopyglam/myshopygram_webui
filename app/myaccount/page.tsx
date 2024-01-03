"use client"
import * as React from 'react';
import Avatar from '@mui/material/Avatar';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Typography from '@mui/material/Typography';
import { following, likes, wishlist, accountPage } from '../../core/navigationConstants';
import { settingPage } from '../../core/navigationConstants';
import { myAccountPage } from '../../core/navigationConstants';
import style from './style.module.css';
import { styled } from '@mui/material/styles';
import MuiAccordion, { AccordionProps } from '@mui/material/Accordion';
import { useRouter } from 'next/navigation';
import { BottomDrawer } from '../../components/drawer/page';
import { FOLLOWING, LIKES, WISHLIST, USER_PROFILE } from '../../core/routes';
import ListItems from '../../components/list-Item/page';
import { EditIcon } from '../../components/MUI-icons/page';
import { Metadata } from 'next';

// export const metadata: Metadata = {
//     title: 'User Order page',
//     description: 'This is User Order Page',
// }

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

export default function MyAccount() {
    const router = useRouter();
    const navigate = (path: string) => {
        router.push(path);
    };

    const onEditProfile = () => {
        router.push(USER_PROFILE)
    };

    return (
        <div>
            <h2 className={style.header}>{accountPage}</h2>
            <div>
                <Box sx={{ flexGrow: 2 }}>
                    <Grid container className={style.topMenu}>
                        <Grid xs>
                            <Avatar className={style.avatar} src="/broken-image.jpg" />
                        </Grid>
                        <Grid xs onClick={() => navigate(FOLLOWING)} className='cursor-pointer'>
                            <strong>{'2'}</strong>
                            <br />
                            <strong>{following}</strong>
                        </Grid>
                        <Grid xs onClick={() => navigate(LIKES)} className='cursor-pointer'>
                            <strong>{'2'}</strong>
                            <br />
                            <strong>{likes}</strong>
                        </Grid>
                        <Grid xs onClick={() => navigate(WISHLIST)} className='cursor-pointer'>
                            <strong>{'2'}</strong>
                            <br />
                            <strong>{wishlist}</strong>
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
                            <EditIcon />
                        </Grid>
                    </Grid>
                </Box>
            </div>
            <ListItems tabsAndPathData={myAccountPage} />
            <div className={style.bottomDrawer}>
            <BottomDrawer tabsAndPathData={settingPage} buttonName='Setting'/>
            </div>
            <hr className='text-gray-400' />

        </div>
    );
}