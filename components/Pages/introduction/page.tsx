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
import shopyglamLogo from '../../../public/icons/shopyglamLogo.svg';
import styles from './style.module.css'
import {
    discoverData, discoverIntro, learnMoreImg,
    learnMore, storyData, tradeInfo, tradeImg, recentPosts,
} from '../../../data/introductionPage';
import appleLogo from '../../../public/icons/apple_360.png';
import googlePlay from '../../../public/icons/googal_play_360.png';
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
                <Container maxWidth="xl" className={`${styles.navHeight} p-0 bgBlack`}>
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
                                    className='fs-13'
                                    key={page}
                                    onClick={handleCloseNavMenu}
                                    sx={{ my: 2, color: 'white', display: 'block', textTransform: 'none' }}
                                >
                                    {page}
                                </Button>
                            ))}
                        </Box>
                        <Box sx={{ flexGrow: 0, display: { xs: 'none', md: 'flex', width: '28%' } }}>
                            <Searchs
                                text='Search'
                                className='bgLightGray w-full rounded-full'
                            />
                        </Box>
                        <Box>
                            <MSButton
                                text="Log in"
                                color='bgRedMaroon'
                                className='fs-15 ml-12 mr-4'
                            />
                        </Box>
                    </Toolbar>
                </Container>
            </AppBar>
            <div className={`bgLightPink h-auto my-12 max-w-7xl mx-auto p-4`} >
                <div className='flex flex-col items-center md:flex-row md:items-start md:justify-between md:space-x-6'>
                    <div className={` ${styles.introHead} py-10 mx-2`}>
                        <p className='italic fs-25 leading-7'>
                            {discoverIntro}
                        </p>
                        <p className='fs-13 mt-2'>
                            {discoverData}
                        </p>
                        <div className='text-center mt-8'>
                            <p className='font-bold fs-13'>
                                Download app
                            </p>
                            <div className={styles.imgCenter}>
                                <img src={googlePlay.src} className={styles.iconsApp} alt="play Store" />
                                <img src={appleLogo.src} className={styles.iconsApp} alt="apple Store" />
                            </div>
                        </div>
                    </div>
                    <div>
                        <img src="https://cdn.myshopygram.com/asset/0_17089325053588_shopygram_image.webp" alt="shopyglam" />
                    </div>
                    <div className={styles.imgAlign}>
                        <img src="https://cdn.myshopygram.com/asset/0_17089394473040_shopygram_image.webp" />
                    </div>
                </div>
            </div>
            <hr className='mb-8 msLightGrayColor' />
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-wrap justify-between items-center -mx-4">
                    <div className="flex flex-wrap w-full lg:w-3/5">
                        {learnMoreImg.map((img) => (
                            <div className="p-3 w-1/2 md:w-1/4">
                                <img
                                    alt="Fashion 1"
                                    className="rounded-2xl"
                                    height="300"
                                    src={img.img}
                                    style={{
                                        aspectRatio: "100/167",
                                        objectFit: "cover",
                                    }}
                                    width="300"
                                />
                            </div>
                        ))}
                    </div>
                    <div className="pl-16 w-full lg:w-2/5 mt-8 lg:mt-0">
                        <div className="max-w-md mx-auto lg:mx-0">
                            <p className="fs-13 font-semibold"> {learnMore} </p>
                            <MSButton
                                text="Learn More"
                                color='bgRedMaroon'
                                className='h-9 w-32 mt-4 fs-13'
                            />
                        </div>
                    </div>
                </div>
            </div>
            <hr className='mt-8 msLightGrayColor' />
            <div className="my-32 flex flex-wrap justify-center gap-4 p-4 bg-white">
                {storyData.map((data, index) => (
                    <div className="flex flex-col items-center">
                        <img
                            alt="Winter Wear"
                            className="h-24 w-24 rounded-full"
                            height="100"
                            src={data.sellerImageUrl}
                            style={{
                                aspectRatio: "100/100",
                                objectFit: "cover",
                            }}
                            width="100"
                        />
                        <span className="mt-2 text-sm font-semibold">{data.sellerName}</span>
                    </div>
                ))}
            </div>
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col items-center md:flex-row md:items-start md:justify-between md:space-x-6">
                    <div className="space-y-8 md:w-1/3 m-auto ml-0">
                        <p className="fs-26 font-semibold "> {tradeInfo}</p>
                        <MSButton
                            text="See the Trends"
                            color='bgRedMaroon'
                            className='fs-13 h-9'
                        />
                    </div>
                    <div className="mt-6 grid grid-cols-2 gap-4 md:mt-0 md:grid-cols-4 md:gap-6">
                        {tradeImg.map((data) => (
                            <img
                                alt="Fashion Trend 1"
                                className="rounded-2xl"
                                height="240"
                                src={data.img}
                                style={{
                                    aspectRatio: "100/170",
                                    objectFit: "cover",
                                }}
                                width="160"
                            />
                        ))}
                    </div>
                </div>
            </div>
            <div>
                <p className='ms-13 text-right mt-16'>
                    Browse all
                </p>
            </div>
            <div className="my-8 max-w-7xl mx-auto">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
                    {recentPosts.map((data) => (
                        <div>
                            <img
                                alt="White sneakers"
                                className="w-full h-auto rounded-2xl"
                                height="300"
                                src={data.img}
                                style={{
                                    aspectRatio: "100/153",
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
