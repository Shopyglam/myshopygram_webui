'use client'
import React, { useEffect, useState } from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import Menu from '@mui/material/Menu';
import MenuIcon from '@mui/icons-material/Menu';
import Container from '@mui/material/Container';
import Button from '@mui/material/Button';
import MenuItem from '@mui/material/MenuItem';
import Searchs from '../../Shared/search/page';
import headerLogo from '../../../public/icons/headerLogo.svg';
import shopyglamLogo from '../../../public/icons/shopyglamLogo.svg';
import styles from './style.module.css'
import Grid from '@mui/material/Grid';
import {
    discoverData, discoverIntro, discoverImg, discoverMobile, learnMoreImg,
    learnMore, storyData, tradeInfo, tradeImg, recentPosts,
} from '../../../data/introductionPage';
import appleLogo from '../../../public/icons/apple_360.png';
import googlePlay from '../../../public/icons/googal_play_360.png';
import ImageList from '@mui/material/ImageList';
import Styles from '../../Shared/story/style.module.css'
import PostCard from '../post-cards/page';
import { MSButton } from '@/components/Shared/button/page';

const pages = ['Discover', 'Shop', 'About Us', 'Contact Us'];

function ResponsiveAppBar() {
    const [viewportWidth, setViewportWidth] = useState<number>();

    useEffect(() => {
        setViewportWidth(window.innerWidth);
    }, []);

    const columns = viewportWidth ? (viewportWidth < 768 ? 1 : 1) : 1;

    const [anchorElNav, setAnchorElNav] = React.useState<null | HTMLElement>(null);
    const [anchorElUser, setAnchorElUser] = React.useState<null | HTMLElement>(null);

    const handleOpenNavMenu = (event: React.MouseEvent<HTMLElement>) => {
        setAnchorElNav(event.currentTarget);
    };

    const handleOpenUserMenu = (event: React.MouseEvent<HTMLElement>) => {
        setAnchorElUser(event.currentTarget);
    };

    const handleCloseNavMenu = () => {
        setAnchorElNav(null);
    };

    const handleCloseUserMenu = () => {
        setAnchorElUser(null);
    };
    return (
        <div className='mb-16'>
            <AppBar position="static" sx={{ backgroundColor: 'transparent', color: 'black', boxShadow: 'none' }}>
                <Container maxWidth="xl" className='p-0 bgBlack'>
                    <Toolbar disableGutters>
                        <Typography
                            className='ml-2'
                        >
                            <img src={shopyglamLogo.src} />
                        </Typography>

                        <Box sx={{ flexGrow: 1, display: { xs: 'flex', md: 'none' } }}>
                            <IconButton
                                size="large"
                                aria-label="account of current user"
                                aria-controls="menu-appbar"
                                aria-haspopup="true"
                                onClick={handleOpenNavMenu}
                                color="inherit"
                            >
                                <MenuIcon />
                            </IconButton>
                            <Menu
                                id="menu-appbar"
                                anchorEl={anchorElNav}
                                anchorOrigin={{
                                    vertical: 'bottom',
                                    horizontal: 'left',
                                }}
                                keepMounted
                                transformOrigin={{
                                    vertical: 'top',
                                    horizontal: 'left',
                                }}
                                open={Boolean(anchorElNav)}
                                onClose={handleCloseNavMenu}
                                sx={{
                                    display: { xs: 'block', md: 'none' },
                                }}
                            >
                                {pages.map((page) => (
                                    <MenuItem key={page} onClick={handleCloseNavMenu}>
                                        <Typography textAlign="center">{page}</Typography>
                                    </MenuItem>
                                ))}
                            </Menu>
                        </Box>
                        <Box sx={{ flexGrow: 1, display: { xs: 'none', md: 'flex' }, justifyContent: 'space-evenly' }}>
                            {pages.map((page) => (
                                <Button
                                    className='fs-16'
                                    key={page}
                                    onClick={handleCloseNavMenu}
                                    sx={{ my: 2, color: 'white', display: 'block', textTransform: 'none' }}
                                >
                                    {page}
                                </Button>
                            ))}
                        </Box>
                        <Box sx={{ flexGrow: 0, display: { xs: 'none', md: 'flex', width: '25%' } }}>
                            <Searchs
                                text='Search'
                                className='bgLightGray w-full rounded-full'
                            />
                        </Box>
                        <Box>
                            <MSButton
                                text="Log in"
                                color='bgPinkishRed'
                                className='fs-18 ml-12 mr-4'
                            />
                        </Box>
                    </Toolbar>
                </Container>
            </AppBar>
            <div className={`bgLightPink h-auto my-12`} >
                <Box sx={{ flexGrow: 1, padding: '12px' }}>
                    <Grid container spacing={3}>
                        <Grid item xs={4.5}>
                            <div className='py-10 mx-2'>
                                <p className='italic fs-30'>
                                    {discoverIntro}
                                </p>
                                <p className='fs-16 mt-2'>
                                    {discoverData}
                                </p>
                                <div className='text-center mt-2'>
                                    <p className='font-bold fs-16'>
                                        Download app
                                    </p>
                                    <div className={styles.imgCenter}>
                                        <img src={googlePlay.src} className={styles.iconsApp} alt="play Store" />
                                        <img src={appleLogo.src} className={styles.iconsApp} alt="apple Store" />
                                    </div>
                                </div>
                            </div>
                        </Grid>
                        <Grid item xs={5}>
                            <div>
                                <PostCard
                                    imagesList={discoverImg}
                                />
                            </div>
                        </Grid>
                        <Grid item xs={2.5} >
                            <div className={styles.imgCenter}>
                                <img src={discoverMobile} className='rounded-3xl' />
                            </div>
                        </Grid>
                    </Grid>
                </Box>
            </div>
            <hr className='mb-8 msLightGrayColor' />
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-wrap justify-between items-center -mx-4">
                    <div className="flex flex-wrap w-full lg:w-3/5">
                        {learnMoreImg.map((img) => (
                            <div className="px-4 w-1/2 md:w-1/4">
                                <img
                                    alt="Fashion 1"
                                    className="rounded-lg"
                                    height="300"
                                    src={img.img}
                                    style={{
                                        aspectRatio: "100/180",
                                        objectFit: "cover",
                                    }}
                                    width="200"
                                />
                            </div>
                        ))}
                    </div>
                    <div className="pl-16 w-full lg:w-2/5 mt-8 lg:mt-0">
                        <div className="max-w-md mx-auto lg:mx-0">
                            <p className="fs-16 font-semibold"> {learnMore} </p>
                            <MSButton
                                text="Learn More"
                                color='bgPinkishRed'
                                className='h-11 w-36 mt-4'
                            />
                        </div>
                    </div>
                </div>
            </div>
            <hr className='mt-8 msLightGrayColor' />
            <div className={`${styles.storyAlign} my-20`}>
                {storyData.map((data, index) => (
                    <div className={Styles.scrollitem} key={index}>
                        <div
                            className={Styles.newstyle}
                        >
                            <img src={data.sellerImageUrl} alt="image" className={styles.storyImg} />
                        </div>
                        <p className='fs-12 font-bold mt-4 text-center'>{data.sellerName}</p>
                    </div>
                ))}
            </div>
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col items-center md:flex-row md:items-start md:justify-between md:space-x-6">
                    <div className="space-y-8 md:w-1/3 m-auto ml-0">
                        <p className="fs-30 font-semibold "> {tradeInfo}</p>
                        <MSButton
                            text="See the Trends"
                            color='bgPinkishRed'
                            className='fs-16'
                        />
                    </div>
                    <div className="mt-6 grid grid-cols-2 gap-4 md:mt-0 md:grid-cols-4 md:gap-6">
                        {tradeImg.map((data) => (
                            <img
                                alt="Fashion Trend 1"
                                className="rounded-lg"
                                height="240"
                                src={data.img}
                                style={{
                                    aspectRatio: "100/180",
                                    objectFit: "cover",
                                }}
                                width="160"
                            />
                        ))}
                    </div>
                </div>
            </div>
            <div>
                <p className='ms-16 text-right mt-12'>
                    Browse all
                </p>
            </div>
            <div className="my-8 max-w-7xl mx-auto">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
                    {recentPosts.map((data) => (
                        <div>
                            <img
                                alt="White sneakers"
                                className="w-full h-auto rounded-lg"
                                height="300"
                                src={data.img}
                                style={{
                                    aspectRatio: "100/150",
                                    objectFit: "cover",
                                }}
                                width="160"
                            />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
export default ResponsiveAppBar;
