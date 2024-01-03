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
import Searchs from '../../components/search/page';
import headerLogo from '../../public/icons/headerLogo.svg';
import styles from './style.module.css';
import Grid from '@mui/material/Grid';
import {
    discoverData, discoverIntro, discoverImg, discoverMobile, learnMoreImg,
    learnQue, learnAns, tradeTitle, storyData, tradeInfo, tradeImg, recentPosts,
} from '../../data/introductionPage';
import PostCard from '../../components/post-cards/page';
import appleLogo from '../../public/icons/apple_360.png';
import googlePlay from '../../public/icons/googal_play_360.png';
import ImageList from '@mui/material/ImageList';
import Styles from '../../components/story/style.module.css'
import { FooterPage } from '../../components/footer-page/page';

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
        <div>
            <AppBar position="static" sx={{ backgroundColor: 'transparent', color: 'black', boxShadow: 'none' }}>
                <Container maxWidth="xl" className='p-0'>
                    <Toolbar disableGutters>
                        <Typography
                        >
                            <img src={headerLogo.src} />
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
                                    key={page}
                                    onClick={handleCloseNavMenu}
                                    sx={{ my: 2, color: 'black', display: 'block', textTransform: 'none' }}
                                >
                                    {page}
                                </Button>
                            ))}
                        </Box>
                        <Box sx={{ flexGrow: 0, display: { xs: 'none', md: 'flex', width: '40%' } }}>
                            <Searchs
                                text='Search'
                                className='bg-[#EAEAEA] w-full rounded-full'
                            />
                            <Button
                                color="inherit"
                                className='ml-4 bg-[#D0E7EC] text-[#385F69] rounded-lg normal-case font-bold'
                            >
                                Log in
                            </Button>
                        </Box>
                    </Toolbar>
                </Container>
            </AppBar>
            <div className={styles.discData}>
                <Box sx={{ flexGrow: 1, padding: '12px' }}>
                    <Grid container spacing={3}>
                        <Grid item xs={4.5}>
                            <div className='py-24 mx-2'>
                                <p className='italic fs-13'>
                                    {discoverIntro}
                                </p>
                                <p className='text-xs mt-2'>
                                    {discoverData}
                                </p>
                                <div className='text-center mt-2'>
                                    <p className='font-bold fs-12'>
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
            <hr className='my-4' />
            <div className='h-auto inline-flex'>
                <div className='flex w-1/2 mx-5'>
                    {learnMoreImg.map((y) => (
                        <ImageList variant="standard" cols={columns} gap={0}>
                            <img
                                className={styles.learnMoreImg}
                                srcSet={`${y.img}?w=150&fit=crop&auto=format&dpr`}
                                src={`${y.img}?w=150&fit=crop&auto=format`}
                                alt="learn more"
                                loading="lazy"
                            />
                        </ImageList>
                    ))}
                </div>
                <div className='w-1/2'>
                    <div className='py-8 px-16'>
                        <p className='fs-16 font-bold'>{learnQue}</p>
                        <p className='fs-12 pr-20 font-bold'>{learnAns}</p>
                        <Button
                            color="inherit"
                            className='bg-[#D0E7EC] mt-3 text-[#385F69]'
                        >
                            Learn More
                        </Button>
                    </div>
                </div>
            </div>
            <hr className='my-3' />
            <div>
                <Typography className='font-bold text-2xl text-center mb-4'>
                    {tradeTitle}
                </Typography>
                <div className={styles.storyAlign}>
                    {storyData.map((data, index) => (
                        <div className={Styles.scrollitem} key={index}>
                            <div
                                className={Styles.newstyle}
                            >
                                <img src={data.sellerImageUrl} alt="image" className={styles.storyImg} />
                            </div>
                            <p className='fs-12 font-bold mt-4'>{data.sellerName}</p>
                        </div>
                    ))}
                </div>
            </div>
            <div className='h-auto inline-flex mt-5'>
                <div className={styles.tradeDiv}>
                    <div className='py-6 px-16'>
                        <Typography className='font-bold text-2xl'>
                            {tradeInfo}
                        </Typography>
                        <Button
                            color="inherit"
                            className='bg-[#D0E7EC] mt-3 text-[#385F69]'
                        >
                            SEE THE TRENDS
                        </Button>
                    </div>
                </div>
                <div className={styles.tradeImg}>
                    {tradeImg.map((y) => (
                        <ImageList variant="standard" cols={columns} gap={0}>
                            <img
                                className={styles.learnMoreImg}
                                srcSet={`${y.img}?w=150&fit=crop&auto=format&dpr`}
                                src={`${y.img}?w=150&fit=crop&auto=format`}
                                alt="learn more"
                                loading="lazy"
                            />
                        </ImageList>
                    ))}
                </div>
            </div>
            <div>
                <Typography className='font-bold text-2xl mt-2'>
                    See the Recent post
                </Typography>
                <Typography className='text-lg float-right'>
                    Browse all
                </Typography>
            </div>
            <div className={styles.recentPost}>
                {recentPosts.map((y) => (
                    <ImageList variant="masonry" cols={columns}>
                        <img
                            className={styles.recentPostImg}
                            srcSet={`${y.img}?w=150&fit=crop&auto=format&dpr`}
                            src={`${y.img}?w=150&fit=crop&auto=format`}
                            alt="learn more"
                            loading="lazy"
                        />
                    </ImageList>
                ))}
            </div>
            <div>
                <FooterPage />
            </div>
        </div>
    );
}
export default ResponsiveAppBar;
