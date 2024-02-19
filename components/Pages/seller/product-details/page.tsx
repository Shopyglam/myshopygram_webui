'use client'
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import SizePicker from '../../../Shared/size-picker/page';
import { MSButton } from '../../../Shared/button/page';
import styles from './style.module.css'
import { RatingAndReview } from '../../../Shared/Rating-and-review/page';
import { Avatar, Button, Card, IconButton } from '@mui/material';
import avatarIcon from '../../../../public/icons/favicon.png'
import shareIcon from '../../../../public/icons/share.svg'
import wishlistIcon from '../../../../public/icons/Whislist.svg'
import React, { useState } from 'react';
import wishlist from './../../../../public/icons/Whislist.svg'
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/swiper-bundle.css";
import { BottomDrawer } from '@/components/Shared/drawer/page';
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import MoreVertOutlinedIcon from "@mui/icons-material/MoreVertOutlined";
import Paper from '@mui/material/Paper';
import { useRouter } from 'next/navigation';
import { useIsMobile } from '@/core/constant';

const itemData = [
    {
        img: [
            "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/73_16971936965519_shopygram_image.webp",
            "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/27_16958196854973_shopygram_image.jpg",
        ],
        title: "Storage",
        id: 1,
    }
]
interface settingDatas {
    name: string;
    id: string;
}

interface postDatas {
    img: any;
    id: string;
    title: string;
}

const imageURLs = [
    "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/27_16958196854973_shopygram_image.jpg",
    "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/73_16971924661039_shopygram_image.webp",
    "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/27_16958196852261_shopygram_image.jpg",
    "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/111_16983895548877_shopygram_image.webp",
    "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/111_16983895552148_shopygram_image.webp",
];

const ProductDetail = () => {
    const [selectedColor, setSelectedColor] = useState<string>('');
    const [count, setCount] = useState(1);
    const [selectedImage, setSelectedImage] = useState(imageURLs[0]);
    const [hoveredImage, setHoveredImage] = useState<string>('');

    const handleThumbnailHover = (image: string) => {
        setSelectedImage(image);
        setHoveredImage(image);
    };

    const handleColorSelection = (color: string) => {
        setSelectedColor(color);
    };

    const handleIncrement = () => {
        setCount((prevCount) => prevCount + 1);
    };

    const handleDecrement = () => {
        if (count > 1) {
            setCount((prevCount) => prevCount - 1);
        }
    };
    const handleThumbnailClick = (image: string) => {
        setSelectedImage(image);
    };
    const isMobile = useIsMobile();
    const router = useRouter();


    return (
        <>
            {isMobile ? (
                <div className='bg-gray-50 overflow-hidden'>
                    <Paper elevation={0} className='rounded-none'>
                        <div className={`${styles.mobileHeader} mr-4 ml-1`}>
                            <ChevronLeftIcon className="text-3xl" onClick={() => router.back()}/>
                            <p className={`fs-16 oneLine font-semibold cursor-pointer`}>{"The Fancy Label"}</p>
                            <div className='flex gap-6'>
                                <img src={shareIcon.src} alt="Share" width="100px" height="32px" />
                                <img src={wishlistIcon.src} alt="Wishlist" width="15px" height="32px" />
                                <img src={wishlistIcon.src} alt="Wishlist" width="15px" height="32px" />
                            </div>
                        </div>
                        <div className="relative px-2">
                            <Swiper className="z-0 px-2">
                                {itemData[0].img?.map((y: string) => (
                                    <SwiperSlide key={y}>
                                        <div
                                            style={{
                                                borderRadius: "12px",
                                                position: "relative",
                                                overflow: "hidden",
                                            }}
                                        >
                                            <img
                                                style={{
                                                    width: "100%",
                                                    height: "100%",
                                                    objectFit: "cover",
                                                }}
                                                srcSet={`${y}?w=248&fit=crop&auto=format&dpr=2 2x`}
                                                src={`${y}?w=248&fit=crop&auto=format`}
                                                loading="lazy"
                                            />
                                            <div
                                                style={{
                                                    position: "absolute", top: 0, left: 0, width: "100%", height: "100%", boxShadow:
                                                        "inset 8px 0 12px -8px rgba(218 210 210), inset -8px 0 12px -8px rgba(218 210 210), inset 0 8px 12px -8px rgba(218 210 210)",
                                                    borderRadius: "12px",
                                                }}
                                            />
                                        </div>
                                    </SwiperSlide>
                                ))}
                            </Swiper>
                            <div className="absolute inset-0 flex items-center justify-between p-4">
                                <button className="bg-white p-2 rounded-full">
                                    <ChevronLeftIcon className="text-black" />
                                </button>
                                <button className="bg-white p-2 rounded-full">
                                </button>
                            </div>
                        </div>
                        <div className="px-3 py-2 space-y-4">
                            <div className="flex items-center justify-between">
                                <p className="text-gray-600 fs-14">
                                    Hair growth rollrMan Matters Derma Roller for Hair Growth, Beard Growth | 0.5mm Titanium 540 Micro Needles
                                    (50 g) Material: Plastic Net Quantity (N): 1 Sizes: Free Size (Length Size: 5 cm) Country of Origin: India
                                </p>
                            </div>
                            <span className="">
                                <span className='fs-16  font-semibold'>
                                    &#8377;{'1000'}
                                </span>
                                <span className='px-2 fs-14'>
                                    <s className='msGrayColor'>&#8377;{'500'}</s>
                                </span>
                                <span className="text-[#FF0000] fs-13">
                                    &#8377;{'50'}<span>&#37; off</span>
                                </span>
                            </span>
                        </div>
                    </Paper >
                    <Paper elevation={0} className='px-5 py-2 my-1.5 border-none'>
                        <p className='font-semibold fs-16'>Colors </p>
                        <div className={`my-2 ${styles.colorsData}`}>
                            {imageURLs.map((image, index) => (
                                <div>
                                    <Avatar variant="rounded"
                                        sx={{ width: 55, height: 80 }}
                                        key={index}
                                        src={image}
                                        className={styles.colorsImag}
                                        alt={`shopygram-${index}`}
                                        onMouseEnter={() => handleThumbnailHover(image)}
                                    />
                                    <p>color</p>
                                </div>
                            ))}
                        </div>
                    </Paper>
                    <Paper elevation={0} className='px-5 py-2 my-1.5 border-none'>
                        <div className="flex flex-col items-start space-y-2">
                            <p className="fs-16 font-semibold">Size</p>
                            <div className="flex space-x-2">
                                <div className='border-2 px-2.5 py-1.5 rounded-xl'>UK 8</div>
                                <div className='border-2 px-2.5 py-1.5 rounded-xl'>UK 8</div>
                            </div>
                        </div>
                    </Paper>
                    <Paper elevation={0} className='border-none flex my-1.5'>
                        <div className='w-1/2 px-3 py-2.5'>
                            <MSButton
                                className={`w-full h-10 rounded-3xl`}
                                text='Add To Cart'
                                size='small'
                                color='msSecondaryBgColor'
                            />
                        </div>
                        <div className='w-1/2 px-3  py-2.5'>
                            <MSButton
                                className='w-full h-10 rounded-3xl'
                                text='Buy Now'
                                size='small'
                                color='msSecondaryBgColor'
                            />
                        </div>
                    </Paper>
                    <Paper elevation={0} className='px-5 py-2 my-1.5 border-none'>
                        <div className="flex flex-col items-start space-y-2">
                            <p className="fs-16 font-semibold">Product Description</p>
                            <p className='fs-14 font-medium text-justify pl-2'>
                                {'Black dark wash 5-pocket mid-rise jeans, clean look with no fade, has a button and zip closure, waistband with belt loops Black dark wash 5-pocket mid-rise jeans, clean look with no fade, has a button and zip closure, waistband with belt loops Black dark wash 5-pocket mid-rise jeans, clean look with no fade, has a button and zip closure, waistband with belt loops Black dark wash 5-pocket mid-rise jeans, clean look with no fade, has a button and zip closure, waistband with belt loops Black dark wash 5-pocket mid-rise jeans, clean look with no fade, has a button and zip closure, waistband with belt loops'}
                            </p>
                        </div>
                    </Paper>
                    <Paper elevation={0} className='px-5 py-2 my-1.5 border-none'>
                        <div className="flex justify-between m-auto">
                            <p className="fs-14 my-auto">
                                <span className='font-semibold'>Sold by :</span>
                                <span> {"Damini Creator"}</span>
                            </p>
                            <div className='border-2 border-gray-500 fs-13 px-4 py-1.5 rounded-xl font-semibold'>Visit Shop</div>
                        </div>
                    </Paper>
                    <Paper elevation={0} className='px-5 py-2 my-1.5 border-none'>
                        <p className="fs-16 font-semibold">7 Days Return and Exchange</p>
                        <p className='fs-14 font-medium text-justify pl-2'>
                            {'Return policies may vary based on product and promotions. For full details on our returns. Please'}
                            &nbsp; <a href="">click here</a>
                        </p>
                    </Paper>
                    <Paper elevation={0} className='px-5 py-2 my-1.5 border-none'>
                        <p className="fs-16 font-semibold">Ratings & Reviews</p>
                        <p className='fs-14 font-medium text-justify pl-2'>
                            {'No reviews yet.'}
                        </p>
                    </Paper>
                </div >
            ) : (
                <div>
                    <Box sx={{ flexGrow: 1 }}>
                        <Grid container >
                            <Grid item xs={5.5}>
                                <Box sx={{ flexGrow: 1 }}>
                                    <Grid container >
                                        <Grid item xs={9} className={styles.productImageContainer}>
                                            <img
                                                src={selectedImage}
                                                alt="Shopygram"
                                                className={styles.productImg}
                                            />
                                        </Grid>
                                        <Grid item xs={0.5} className={styles.productImages}>
                                        </Grid>
                                        <Grid item xs={2.4} className={`${styles.productImages} ${styles.productImageContainer}`}>
                                            <div className={styles.productSubData}>
                                                {imageURLs.map((image, index) => (
                                                    <img
                                                        key={index}
                                                        src={image}
                                                        className={`${styles.productSubImg} ${image === hoveredImage ? styles.hoveredBorder : ''}`}
                                                        alt={`shopygram-${index}`}
                                                        onMouseEnter={() => handleThumbnailHover(image)}
                                                    />
                                                ))}
                                            </div>
                                        </Grid>
                                    </Grid>
                                </Box>
                            </Grid>
                            <Grid item xs={6.5}>
                                <div className={`msBgGrayColor ${styles.header}`}>
                                    <div className='flex pl-7 justify-around'>
                                        <div className='mr-1'>
                                            <Avatar alt="Remy Sharp" src={avatarIcon.src} sx={{ width: 30, height: 30 }} />
                                        </div>
                                        <div className='m-auto'>
                                            <p className={`fs-13 font-medium`}>{'The Fancy Label'}</p>
                                        </div>
                                    </div>
                                    <MSButton
                                        size='small'
                                        color='msSecondaryBgColor'
                                        text='Following'
                                        className='ml-5 rounded-2xl px-3.5 h-7 fs-12'
                                    />
                                    <img
                                        src={shareIcon.src}
                                        aria-label='share'
                                        className='h-7 pr-3'
                                    />
                                </div>
                                <div className='mt-4 msBgGrayColor'>
                                    <div className='pr-4 pl-7 py-2'>
                                        <div>
                                            <p>
                                                <span className="">
                                                    <span className='fs-20'>
                                                        &#8377;{'1000'}
                                                    </span>
                                                    <span className='px-2 fs-12'>
                                                        <s className='msGrayColor'>&#8377;{'500'}</s>
                                                    </span>
                                                    <span className="text-[#FF0000] fs-12">
                                                        &#8377;{'50'}<span>&#37; off</span>
                                                    </span>
                                                </span>
                                            </p>
                                            <p className='fs-13'>
                                                {'black Mat with Boosted sound black Mat with Boosted sound'}
                                            </p>
                                            <hr className='my-3 msLightGrayColor' />
                                        </div>
                                        <div>
                                            <div>
                                                <p className='font-medium'>Colors : &nbsp;
                                                    <span className='fs-14'>No color</span>
                                                </p>
                                                <div className={`my-2 ${styles.colorsData}`}>
                                                    {imageURLs.map((image, index) => (
                                                        <Avatar variant="rounded"
                                                            sx={{ width: 55, height: 80 }}
                                                            key={index}
                                                            src={image}
                                                            className={styles.colorsImag}
                                                            alt={`shopygram-${index}`}
                                                            onMouseEnter={() => handleThumbnailHover(image)}
                                                        />
                                                    ))}
                                                </div>
                                            </div>
                                            <div>
                                                <p className='font-medium'>Size :</p>
                                                <div className='my-2'>
                                                    <SizePicker size='M' />
                                                    <SizePicker size='S' />
                                                    <SizePicker size='L' />
                                                    <SizePicker size='XL' />
                                                    <SizePicker size='XXL' />
                                                </div>
                                            </div>
                                            <div>
                                                <p className='font-medium'>QTY :</p>
                                                <div className='my-2'>
                                                    <div style={{ display: 'flex', alignItems: 'center' }}>
                                                        <button
                                                            className='border border-[#464646] px-2.5'
                                                            onClick={handleDecrement}
                                                        >
                                                            -
                                                        </button>
                                                        <span
                                                            className='border border-[#464646] px-2.5'
                                                        >
                                                            {count}
                                                        </span>
                                                        <button
                                                            className='border border-[#464646] px-2.5'
                                                            onClick={handleIncrement}
                                                        >
                                                            +
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className='pt-4 flex gap-10 '>
                                                <div className='ml-5 flex justify-center'>
                                                    <img
                                                        src={wishlist.src}
                                                        className="w-full "
                                                    />
                                                </div>

                                                <div className='w-1/2 px-3 '>
                                                    <MSButton
                                                        className={`w-full h-9 rounded-3xl`}
                                                        text='Add To Cart'
                                                        size='small'
                                                        color='msSecondaryBgColor'
                                                    />
                                                </div>
                                                <div className='w-1/2 px-3'>
                                                    <MSButton
                                                        className='w-full h-9 rounded-3xl'
                                                        text='Buy Now'
                                                        size='small'
                                                        color='msSecondaryBgColor'
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                        <hr className='my-4 msLightGrayColor' />
                                        <div className='w-4/5'>
                                            <p className='font-semibold fs-14'>Product Description</p>
                                            <p className='fs-12 font-medium text-justify'>
                                                {'Black dark wash 5-pocket mid-rise jeans, clean look with no fade, has a button and zip closure, waistband with belt loops Black dark wash 5-pocket mid-rise jeans, clean look with no fade, has a button and zip closure, waistband with belt loops Black dark wash 5-pocket mid-rise jeans, clean look with no fade, has a button and zip closure, waistband with belt loops Black dark wash 5-pocket mid-rise jeans, clean look with no fade, has a button and zip closure, waistband with belt loops Black dark wash 5-pocket mid-rise jeans, clean look with no fade, has a button and zip closure, waistband with belt loops'}
                                            </p>
                                        </div>
                                        <hr className='my-3 msLightGrayColor' />
                                        <div className='w-4/5'>
                                            <p className='font-semibold fs-14'>Returns and Exchange</p>
                                            <p className='fs-12 font-medium text-justify'>
                                                Easy 30 days return and exchange. Return Policies may vary based on products and promotions.
                                                For full details on our Returns Policies, please
                                                Easy 30 days return and exchange. Return Policies may vary based on products and promotions.
                                                For full details on our Returns Policies, please
                                                &nbsp;
                                                <button className='msBlueColor'>click here</button>.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </Grid>
                        </Grid>
                    </Box>
                    <div>
                        <strong>Rating & Review</strong>
                        <hr className='border-t-2 mt-2 mb-5 text-msGrayColor' />
                        <div className={`h-28 mslightBlueBgColor ${styles.reviewData}`}>
                            <div className="px-3">
                                <div className="flex justify-start w-fit">
                                    <div className={`border-r-2 border-gray-400 border-solid ${styles.reviewScore}`}>
                                        <p className="fs-24 font-medium">{'4.5'}/5</p>
                                        <div className='ml-1 pr-2'>
                                            <p className={`fs-12 font-normal ${styles.primaryStyle}`}>Overall Rating</p>
                                            <p className="fs-12 msGrayColor">{'1500'} Verify Rating</p>
                                        </div>
                                    </div>
                                    <div className='ml-3'>
                                        <p className={`fs-12 font-normal msGrayColor ${styles.primary}`}>Write a Product Review</p>
                                        <MSButton
                                            text='Write Review'
                                            color='msSecondaryBgColor'
                                            className='h-7 px-2 fs-13 rounded-3xl'
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                        <br />
                        <div className={`msBgGrayColor mb-4 ${styles.ratingAlign}`}>
                            <RatingAndReview />
                            <RatingAndReview />
                            <RatingAndReview />
                            <p className='font-medium fs-14 py-2 float-end msBlueColor cursor-pointer'>See more</p>
                        </div>
                    </div>
                    <div>
                        {/* CARD */}
                    </div>
                </div>
            )}
        </>
    );
};

export default ProductDetail;
