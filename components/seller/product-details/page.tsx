'use client'
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import SizePicker from '../../../components/size-picker/page';
import { MSButton } from '../../../components/button/page';
import styles from './style.module.css'
import { RatingAndReview } from '../../../components/Rating-and-review/page';
import { Avatar } from '@mui/material';
import avatarIcon from '../../../public/icons/favicon.png'
import shareIcon from '../../../public/icons/share.svg'
import React, { useState } from 'react';
import wishlist from './../../../public/icons/Whislist.svg'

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

    return (
        <div>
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
                                <div className='flex pl-7'>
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
                                                    {/* <strong> */}
                                                    &#8377;{'1000'}
                                                    {/* </strong> */}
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
        </div>
    );
};

export default ProductDetail;
