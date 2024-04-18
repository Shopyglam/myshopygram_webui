"use client"
import React, { useState } from "react";
import SubHeader from "@/components/Shared/subheader/page";
import IntroSvg from "../../../../public/icons/seller-graphic.svg";
import { AppBar, Avatar, BottomNavigation, Box, Button, Container, Grid, IconButton, ListItemText, Menu, MenuItem, Toolbar, Typography } from "@mui/material";
import { MSButton } from "@/components/Shared/button/page";
import { regSeller, useIsMobile } from "@/core/constant";
import headerLogo from '../../../../public/icons/shopyglamLogo.svg';
import MenuIcon from '@mui/icons-material/Menu';
import styles from './style.module.css'
import { introHeader, introSubHeader } from "@/data/introductionPage";
import appleLogo from '../../../../public/icons/apple_360.png';
import googlePlay from '../../../../public/icons/googal_play_360.png';
import introHead from '../../../../public/icons/sellerIntroHead.svg';
import zeroReturnFees from '../../../../public/icons/zeroReturnFees.svg';
import activeBank from '../../../../public/icons/activeBank.svg';
import freeAdvertisements from '../../../../public/icons/freeAdvertisements.svg';
import freeInfluencer from '../../../../public/icons/freeInfluencer.svg';
import GST from '../../../../public/icons/GST.svg';
import immediateStore from '../../../../public/icons/immediateStorefront.svg';
import instantOnboarding from '../../../../public/icons/instantOnboarding.svg';
import organicSEO from '../../../../public/icons/organicSEObyInfluencers.svg';
import payWhenSell from '../../../../public/icons/paywhensell.svg';
import productsAcross from '../../../../public/icons/productsAcrossSocialPlatforms.svg';
import productInfo from '../../../../public/icons/productInfo.svg';

export default function SellerIntroduction(props: any) {

    const isMobile = useIsMobile();
    const pages = ['Sell Online', 'How it works', 'Pricing & Commission', 'Shipping & Returns', "Don't Have GST"];

    const handleOpenNavMenu = (event: React.MouseEvent<HTMLElement>) => {
        setAnchorElNav(event.currentTarget);
    };
    const handleCloseNavMenu = () => {
        setAnchorElNav(null);
    };
    const [anchorElNav, setAnchorElNav] = React.useState<null | HTMLElement>(null);
    const [anchorElUser, setAnchorElUser] = React.useState<null | HTMLElement>(null);

    return (
        <>
            {isMobile ? (
                <div>
                    <SubHeader title={regSeller} />
                    <Container maxWidth="sm">
                        <img src={IntroSvg.src} alt="intro" width="80%" className=" mx-auto" />
                    </Container>
                    <BottomNavigation
                        showLabels
                    >
                        <MSButton
                            text="Register as a Seller"
                            color="msSecondaryBgColor"
                            className=" bottom-0 mx-5 rounded-full w-full"
                        />
                    </BottomNavigation>
                </div>
            ) : (
                <div className="my-6">
                    <AppBar position="static"  className={`bgBlack ${styles.appBar}`}>
                        <Container maxWidth="xl" className='p-0'>
                            <Toolbar disableGutters sx={{ justifyContent: 'space-between', alignItems: 'center' }}>
                                <div >
                                    <img src={headerLogo.src} className={styles.logStyle}/>
                                </div>
                                {Boolean(anchorElNav) ? (
                                    <div></div>
                                ) : (
                                    <Box sx={{ display: { xs: 'none', md: 'flex' }, justifyContent: 'space-evenly', width: '100%' }}>
                                        {pages.map((page) => (
                                            <Button
                                                className="fs-13 text"
                                                key={page}
                                                onClick={handleCloseNavMenu}
                                                sx={{ my: 2, color: 'white', display: 'flex', textTransform: 'none' }}
                                            >
                                                {page}
                                            </Button>
                                        ))}
                                    </Box>
                                )}
                                <Box sx={{ flexGrow: 1, display: { xs: 'flex', md: 'none', width: '25%' } }}></Box>

                                <Box sx={{ margin: "auto", display: "flex", justifyContent: 'flex-end' }}>
                                        <Avatar src={""} className="m-auto" />
                                        <Box sx={{ marginLeft: 1 }}>
                                            <Typography className="fs-13">Shopyglam</Typography>
                                            <Typography className="fs-11">Shopy</Typography>
                                        </Box>
                                    </Box>
                                <Box sx={{ margin: "auto", display: "flex", justifyContent: 'flex-end' }}>
                                    <MSButton
                                        color="bgPinkishRed"
                                        className='ml-6 fs-15 rounded-lg font-bold w-full'
                                        text="Start Selling"
                                        size="small"
                                    />
                                </Box>
                                <Box sx={{ flexGrow: 1, display: { xs: 'flex', md: 'none', justifyContent: 'flex-end' } }}>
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
                                            horizontal: 'right',
                                        }}
                                        keepMounted
                                        transformOrigin={{
                                            vertical: 'top',
                                            horizontal: 'right',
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
                            </Toolbar>
                        </Container>
                    </AppBar>
                    <div className={`${styles.discData} bgBlushPink`} >
                        <Box sx={{ flexGrow: 1, padding: '0px 12px', paddingTop:'12px'}}>
                            <Grid container spacing={3} className="mt-0">
                                <Grid item xs={5.4}>
                                    <div className='mx-2'>
                                        <p className={`${styles.introHead} textPurple font-semibold`}>
                                            {introHeader}
                                        </p>
                                        <p className='fs-13 italic font-semibold my-8'>
                                            {introSubHeader}
                                        </p>
                                        <div className="text-center">
                                            <MSButton
                                               text='Start Selling'
                                               color="bgRedMaroon"
                                               className="fs-15 px-10 h-9 font-semibold"
                                               
                                            />
                                        </div>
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
                                <Grid item xs={6.6} className={styles.intHeadImg}>
                                    <div className="">
                                        <img src={introHead.src} className='rounded-3xl' />
                                    </div>
                                </Grid>
                            </Grid>
                        </Box>
                    </div>
                    <hr className='msLightGrayColor my-14' />
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="text-center">
                            <div className="fs-51 font-semibold sm:leading-10 textPurple">
                                What you require to start selling
                            </div>
                        </div>
                        <div className="mt-4">
                            <ul className="md:grid md:grid-cols-3 md:gap-x-8 md:gap-y-10 m">
                                <li className={`${styles.listAlign} md:mt-0}`}>
                                    <div className="flex bottom-0 justify-center">
                                        <img src={GST.src} alt="gst" />
                                    </div>
                                </li>
                                <li className={`${styles.listAlign} md:mt-0}`}>
                                    <div className="flex items-center justify-center">
                                        <img src={activeBank.src} alt="activeBank" />
                                    </div>
                                </li>
                                <li className={`${styles.listAlign} md:mt-0}`}>
                                    <div className="flex items-center justify-center">
                                        <img src={productInfo.src} alt="productInfo" />
                                    </div>
                                </li>
                            </ul>
                        </div>
                        <div className="mt-8">
                            <ul className="md:grid md:grid-cols-3 md:gap-x-8 md:gap-y-10">
                                <li className={` md:mt-0`}>
                                    <div className="mt-5 text-center">
                                        <p className="fs-16 font font-semibold">GST Number of your business</p>
                                    </div>
                                </li>
                                <li className={` md:mt-0`}>
                                    <div className="mt-5 text-center">
                                        <p className="fs-16 font font-semibold">Active Bank Account</p>
                                    </div>
                                </li>
                                <li className={` md:mt-0`}>
                                    <div className="mt-5 text-center">
                                        <p className="fs-16 font font-semibold">Product info and images to
                                            create listing</p>
                                    </div>
                                </li>
                            </ul>
                        </div>
                    </div>
                    <hr className='msLightGrayColor my-14' />

                    <Grid container spacing={5}>
                        <Grid item xs={4.2} className="m-auto">
                            <div className={`space-y-4`}>
                                <h1 className="fs-51 textPurple font-bold text-center md:text-left">WHY WITH US ?</h1>
                                <p className="fs-13 text-center md:text-left font-semibold">
                                    All the benefits that come with selling on 
                                     <span className="text-[#385F69] italic"> Shopyglam </span> 
                                    are designed to
                                    help you sell more, and make it easier to grow your business.
                                </p>
                            </div>
                        </Grid>
                        <Grid item xs={7.8}>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
                                <div className="flex items-start space-x-2">
                                    <img src={instantOnboarding.src} className="mr-2" alt="Instant Onboarding" />
                                    <div>
                                        <h2 className="font-semibold fs-16">Instant Onboarding</h2>
                                        <p className="fs-15 font-medium">
                                            Instant onboarding and streamlined product listing for sellers,
                                            ensuring a smooth and efficient experience to start generating
                                            sales quickly.
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-start space-x-2">
                                    <img src={payWhenSell.src} className="mr-2" alt="Pay when you sell" />
                                    <div>
                                        <h2 className="font-semibold fs-16">Pay when you sell</h2>
                                        <p className="fs-15">
                                            Fair and transparent fes structure Pay only when you make a
                                            sale no fixed fees or subscriptions.
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-start space-x-2">
                                    <img src={zeroReturnFees.src} className="mr-2" alt="Zero Return Fees" />
                                    <div>
                                        <h2 className="font-semibold fs-16">Zero Return Fees</h2>
                                        <p className="fs-15">
                                            No return fees for sellers, relieving financial burden and
                                            ensuring a cost- effective selling experience.
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-start space-x-2">
                                    <img src={freeAdvertisements.src} className="mr-2" alt="Free Advertisements" />
                                    <div>
                                        <h2 className="font-semibold fs-16">Free Advertisements</h2>
                                        <p className="fs-15">
                                            Free marketplace advertisements amplify product visibility,
                                            reaching a wide sudience and driving potential sales for seliers.
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-start space-x-2">
                                    <img src={freeInfluencer.src} className="mr-2" alt="Free Influencer Promotions" />
                                    <div>
                                        <h2 className="font-semibold fs-16">Free Influencer Promotions</h2>
                                        <p className="fs-15">
                                            Free influencer promotions drive buzz and targeted traffic to your
                                            products, maximizing exposure without extra costs for sellers.
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-start space-x-2">
                                    <img src={immediateStore.src} className="mr-2" alt="Immediate Storefront" />
                                    <div>
                                        <h2 className="font-semibold fs-16">Immediate Storefront</h2>
                                        <p className="fs-15">
                                            Instant storefront for immediate visibility to potential buyers,
                                            enabling quick sales generation upon joining.
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-start space-x-2">
                                    <img src={organicSEO.src} className="mr-2" alt="Organic SEO by Influencers" />
                                    <div>
                                        <h2 className="font-semibold fs-16">Organic SEO by Influencers</h2>
                                        <p className="fs-15">
                                            Influencers boost SEO and visibility of your products, attracting
                                            organic traffic and increasing sales potential.
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-start space-x-2">
                                    <img src={productsAcross.src} className="mr-2" alt="Social Platforms" />
                                    <div>
                                        <h2 className="font-semibold fs-16">Products Across Social Platforms</h2>
                                        <p className="fs-15">
                                            Expand product availability through resellers on social platforms.
                                            Vlogging and blogging reach wider audiences, attracting potential
                                            buyers and increasing product reach.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </Grid>
                    </Grid>
                    <hr className='msLightGrayColor mt-14 mb-9' />
                    <p className="fs-51 textPurple font-bold text-center">How it works</p>
                    <div className="mt-8">
                        <nav aria-label="Progress" className="mx-24">
                            <ol className="flex items-center justify-around space-x-6" role="list">
                                <li className="flex items-center">
                                    <div className={`"fs-13 font-medium rounded-full textPurple ${styles.numberBorder}`}>
                                        1
                                    </div>
                                </li>
                                <div className={`rounded-full ${styles.divRadial}`}/>
                                <li className="flex items-center">
                                    <div className={`"fs-13 font-medium rounded-full textPurple ${styles.numberBorder}`}>
                                        2
                                    </div>
                                </li>
                                <div className={`rounded-full ${styles.divRadial}`}/>
                                <li className="flex items-center">
                                    <div className={`"fs-13 font-medium rounded-full textPurple ${styles.numberBorder}`}>
                                        3
                                    </div>
                                </li>
                                <div className={`rounded-full ${styles.divRadial}`}/>
                                <li className="flex items-center">
                                    <div className={`"fs-13 font-medium rounded-full textPurple ${styles.numberBorder}`}>
                                        4
                                    </div>
                                </li>
                                <div className={`rounded-full ${styles.divRadial}`}/>
                                <li className="flex items-center">
                                    <div className={`"fs-13 font-medium rounded-full textPurple ${styles.numberBorder}`}>
                                        5
                                    </div>
                                </li>
                            </ol>
                        </nav>
                        <ul className="md:grid md:grid-cols-5 md:gap-x-20 md:gap-y-10 my-4">
                            <li className={` md:mt-0 text-center`}>
                                <p className="mt-4 fs-24 font-semibold">Create Account</p>
                            </li>
                            <li className={` md:mt-0 text-center`}>
                                <p className="mt-4 fs-24 font-semibold">List Product</p>
                            </li>
                            <li className={` md:mt-0 text-center`}>
                                <p className="mt-4 fs-24 font-semibold">Get Orders</p>
                            </li>
                            <li className={` md:mt-0 text-center`}>
                                <p className="mt-4 fs-24 font-semibold">Lowest Cost Shipping</p>
                            </li>
                            <li className={` md:mt-0 text-center`}>
                                <p className="mt-4 fs-24 font-semibold">Receive Payments</p>
                            </li>
                        </ul>
                        <ul className="md:grid md:grid-cols-5 md:gap-x-20 md:gap-y-16 mt-6">
                            <li className={` md:mt-0 leading-7`}>
                                <div className="mt-2 fs-15">
                                    All you need is:
                                    <div className="list-disc pl-5">
                                        <ul>
                                        <li>GSTIN (for GST seller) or Enrolment ID/ UIN (for non - GST sellers)</li>
                                        <li>Bank Account</li>
                                        </ul>
                                       
                                    </div>
                                </div>
                            </li>
                            <li className={` md:mt-0 leading-7`}>
                                <p className="mt-2 fs-15">
                                    List the products you want to sell in your supplier panel
                                </p>
                            </li>
                            <li className={` md:mt-0 leading-7`}>
                                <p className="mt-2 fs-15">
                                    Start getting orders from crores of Indians actively shopping on your platform
                                </p>
                            </li>
                            <li className={` md:mt-0 leading-7`}>
                                <p className="mt-2 fs-15">Product are shipped to customers at lowest costs</p>
                            </li>
                            <li className={` md:mt-0 leading-7`}>
                                <p className="mt-2 fs-15">
                                    Payments are deposited directly to your bank account following 7-day payment cycle form order delivery.
                                </p>
                            </li>
                        </ul>
                    </div>
                </div>
            )}
        </>
    );
}


