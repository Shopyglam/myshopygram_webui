'use client'
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import { MSButton } from '../../Shared/button/page';
import styles from './style.module.css'
import { RatingAndReview } from '../../Shared/Rating-and-review/page';
import { Avatar, Button, Rating } from '@mui/material';
import avatarIcon from '../../../public/icons/favicon.png'
import wishlistWhite from '../../../public/icons/wishlistWhite.svg'
import shareIcon from '../../../public/icons/share.svg'
import wishlistIcon from '../../../public/icons/Whislist.svg'
import React, { useEffect, useState } from 'react';
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/swiper-bundle.css";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import Paper from '@mui/material/Paper';
import { useRouter } from 'next/navigation';
import { useIsMobile } from '@/core/constant';
import { Get_Product_By_Id } from '@/graphql/queries/product';
import { useQuery } from '@apollo/client';
import CircularProgress from '@mui/material/CircularProgress';
import Alert from '@mui/material/Alert';
import ReactImageMagnify from 'react-image-magnify';
import { ReviewData } from '@/core/interface/review';


const ProductDetail = () => {
    const [selectedColor, setSelectedColor] = useState<string>('');
    const [selectedImage, setSelectedImage] = useState<string>('');
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const [count, setCount] = useState<number>(1);
    const [hoveredImage, setHoveredImage] = useState<string>('');
    const [selectedSize, setSelectedSize] = useState<{ id: string; name: string } | null>(null);
    const [selectedSizeDetails, setSelectedSizeDetails] = useState<any>(null);
    const [showAllReviews, setShowAllReviews] = useState(false);

    const handleIncrement = () => {
        setCount((prevCount) => prevCount + 1);
    };

    const handleDecrement = () => {
        if (count > 1) {
            setCount((prevCount) => prevCount - 1);
        }
    };
    const isMobile = useIsMobile();
    const router = useRouter();
    const productId = 1;

    const { loading: productLoading, error: productError, data: productData } = useQuery(Get_Product_By_Id, {
        variables: { productId },
    });
    let getProductData = productData?.getProductById;

    useEffect(() => {
        if (productData && productData.getProductById && productData.getProductById.variants.length > 0) {
            const firstVariant = productData.getProductById.variants[0];
            setSelectedColor(firstVariant.color.name);
            setSelectedImage(firstVariant.color.assets[0]);
            setIsLoading(false);
        }
    }, [productData]);

    const firstAvailableSize = getProductData?.variants.find((variant: any) => {
        return variant.color.name === selectedColor && variant.sizes.length > 0;
    })?.sizes[0];

    useEffect(() => {
        if (firstAvailableSize) {
            setSelectedSize(firstAvailableSize);
            const selectedVariant = getProductData?.variants.find((variant: any) =>
                variant.sizes.some((s: any) => s.id === firstAvailableSize.id)
            );
            if (selectedVariant) {
                const selectedSizeInfo = selectedVariant.sizes.find((s: any) => s.id === firstAvailableSize.id);
                if (selectedSizeInfo) {
                    setSelectedSizeDetails(selectedSizeInfo);
                }
            }
        }
    }, [selectedColor]);

    const reviewsToShowInitially = 3; // Number of reviews to show by default

    const toggleReviewVisibility = () => {
        setShowAllReviews(!showAllReviews);
    };

    const handleColorClick = (colorName: string, assets: string[]) => {
        setSelectedColor(colorName);
        setSelectedImage(assets[0]);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    if (productLoading) {
        return (
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
                <CircularProgress />
            </div>
        );
    }

    if (productError) {
        return (
            <Alert severity="error">
                <p>Error: {productError.message}</p>
            </Alert>
        );
    }
    const handleThumbnailHover = (image: string) => {
        setHoveredImage(image);
    };

    const handleThumbnailClick = (image: string) => {
        setSelectedImage(image);
    };
    const handleSizeSelect = (size: { id: string; name: string }) => {
        setSelectedSize(size);
        const selectedVariant = getProductData?.variants.find((variant: any) =>
            variant.sizes.some((s: any) => s.id === size.id)
        );
        if (selectedVariant) {
            const selectedSizeInfo = selectedVariant.sizes.find((s: any) => s.id === size.id);
            if (selectedSizeInfo) {
                setSelectedSizeDetails(selectedSizeInfo);
            }
        }
    };

    const viewReviewImage = (getProductData: ReviewData) => {
        console.log('ReviewData', getProductData);
    }

    const calculateDiscountPercentage = (sellingPrice: number, mrp: number) => {
        const discountPercentage = ((mrp - sellingPrice) / mrp) * 100;
        return discountPercentage.toFixed(2);
    };
    //  IMAGE Zoom

    // var product ={selectedImage};
    // const imageProps = {
    //     smallImage: {
    //       alt: 'Phasellus laoreet',
    //       isFluidWidth: true,
    //       src: product,
    //     },
    //     largeImage: {
    //       src: product,
    //       width: 1200,
    //       height: 1800,
    //     },
    //     enlargedImageContainerStyle: { background: '#fff', zIndex: 9 },
    //   };

    return (
        <>
            {isMobile ? (
                <div className='bg-gray-50 overflow-hidden'>
                    <Paper elevation={0} className='rounded-none'>
                        <div className={`${styles.mobileHeader} mr-4 ml-1`}>
                            <ChevronLeftIcon className="text-3xl" onClick={() => router.back()} />
                            <p className={`fs-16 oneLine font-semibold cursor-pointer`}>{getProductData.name}</p>
                            <div className='flex gap-6'>
                                <img src={shareIcon.src} alt="Share" width="100px" height="32px" />
                                <img src={wishlistIcon.src} alt="Wishlist" width="15px" height="32px" />
                                <img src={wishlistIcon.src} alt="Wishlist" width="15px" height="32px" />
                            </div>
                        </div>
                        <div className="relative px-2">
                            <Swiper className="z-0 px-2">
                                {getProductData?.variants.map((variant: any) => {
                                    if (variant.color.name === selectedColor) {
                                        return variant.color.assets.map((asset: string, index: number) => (
                                            <SwiperSlide key={index}>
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
                                                        src={asset}
                                                        alt={`Product Image ${index + 1}`}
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
                                        ));
                                    }
                                    return null;
                                })}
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
                                    {getProductData.description}
                                </p>
                            </div>
                            <span className="">
                                {selectedSizeDetails && (
                                    <span>
                                        <span className='fs-16 font-semibold'>
                                            &#8377;{selectedSizeDetails?.sellingPrice}
                                        </span>
                                        <span className='px-2 fs-14'>
                                            <s className='msGrayColor'>&#8377;{selectedSizeDetails?.mrp}</s>
                                        </span>
                                        <span className="text-[#FF0000] fs-13">
                                            &#8377;{calculateDiscountPercentage(selectedSizeDetails?.sellingPrice, selectedSizeDetails?.mrp)}
                                            <span>% off</span>
                                        </span>
                                    </span>
                                )}
                            </span>
                        </div>
                    </Paper >


                    <div className="my-4">
                        <Paper elevation={0} className='px-5 py-2 border-none'>
                            <p className='font-semibold text-lg'>Colors</p>
                        </Paper>
                        <Paper elevation={0} className='px-5 py-2 border-none flex'>

                            {getProductData.variants.map((variant: any, index: any) => (
                                <div key={index} className={`flex flex-wrap items-center ${styles.colorsData}`}>
                                    <div className="mr-4 mb-4">
                                        <Avatar
                                            variant="rounded"
                                            sx={{ width: 55, height: 80 }}
                                            src={variant.color.assets[0]}
                                            alt={`shopyglam-${variant.color.name}`}
                                            onClick={() => handleColorClick(variant.color.name, variant.color.assets)}
                                        />
                                        <p className="text-sm mt-2">{variant.color.name}</p>
                                    </div>
                                </div>
                            ))}
                        </Paper>

                        <Paper elevation={0} className='px-5 py-2 border-none mt-4'>
                            <p className='font-semibold text-lg'>Sizes</p>
                        </Paper>
                        <Paper elevation={0} className='px-5 py-2 border-none'>
                            <div className="flex flex-wrap">
                                {getProductData.variants.map((variant: any) => (
                                    variant.sizes.map((size: any) => (
                                        <div
                                            key={size.id}
                                            className={`border-2 px-3 py-1.5 rounded-xl mb-2 mr-2 cursor-pointer ${selectedSize && selectedSize.id === size.id ? 'border-2 border-solid border-[#32b5ff]' : 'border-gray-400'
                                                }`}
                                            onClick={() => handleSizeSelect(size)}
                                        >
                                            {size.name}
                                        </div>
                                    ))
                                ))}
                            </div>
                        </Paper>
                    </div>


                    <Paper elevation={0} className='border-none flex my-1.5'>
                        <div className='w-1/2 px-3 py-2.5'>
                            <MSButton
                                className={`w-full h-10 rounded-3xl bgBlack`}
                                text='Add To Cart'
                                size='small'
                            />
                        </div>
                        <div className='w-1/2 px-3  py-2.5'>
                            <MSButton
                                className='w-full h-10 rounded-3xl'
                                text='Buy Now'
                                size='small'
                                color='bgRedMaroon'
                            />
                        </div>
                    </Paper>
                    <Paper elevation={0} className='px-5 py-2 my-1.5 border-none'>
                        <div className="flex flex-col items-start space-y-2">
                            <p className="fs-16 font-semibold">Product Description</p>
                            <p className='fs-14 font-medium text-justify pl-2'>
                                {productData && getProductData.description}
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
                        <p className="fs-16 font-semibold mb-3">Ratings & Reviews</p>
                        {getProductData.reviews.length >= 2 && (
                            <p
                                className="fs-16 font-semibold textPurple mb-3 float-end cursor-pointer"
                                onClick={() => viewReviewImage(getProductData)}
                            >
                                + {getProductData.reviews.length - 1} More
                            </p>
                        )}
                        {getProductData.reviews.length === 0 ? (
                            <p className='fs-14 font-medium text-justify pl-2'>
                                No reviews yet.
                            </p>
                        ) : (
                            <div>
                                <Rating
                                    name="read-only"
                                    value={getProductData.reviews[0].rating}
                                    readOnly
                                    size="small"
                                    sx={{ color: '#7D2C42' }}
                                />
                                <span className='font-semibold fs-14 ml-10'>{getProductData.reviews[0].title}</span>
                                <p className='fs-14 msGrayColor indent-2'>{getProductData.reviews[0].description}</p>
                                <div className={styles.reviewImagesContainer}>
                                    {getProductData.reviews[0].images.map((imgUrl: any, index: number) => (
                                        <img
                                            key={index}
                                            src={imgUrl}
                                            alt={`Review Image ${index}`}
                                            className={styles.reviewImgAlign}
                                            onClick={() => viewReviewImage(getProductData)}
                                        />
                                    ))}
                                </div>
                                <p className='font-semibold fs-14'>{getProductData.reviews[0].author.userName}</p>
                            </div>
                        )}
                    </Paper>

                </div >
            ) : (

                <div className='mt-32'>
                    <Box sx={{ flexGrow: 1 }}>
                        <Grid container >
                            <Grid item xs={5}>
                                <Box sx={{ flexGrow: 1 }}>
                                    <Grid container >
                                        <Grid item xs={9} className={styles.productImageContainer}>
                                            {/* <img
                                                src={selectedImage}
                                                alt="Shopyglam"
                                                className={styles.productImg}
                                            /> */}
                                            <ReactImageMagnify
                                                {...{
                                                    smallImage: {
                                                        alt: 'Product Image',
                                                        isFluidWidth: true,
                                                        src: selectedImage,
                                                        sizes: '(max-width: 480px) 100vw, (max-width: 1200px) 30vw, 360px'
                                                    },
                                                    largeImage: {
                                                        src: selectedImage,
                                                        width: 2000,
                                                        height: 1800,
                                                    },
                                                    enlargedImageContainerStyle: {
                                                        zIndex: "1500",
                                                        backgroundColor: 'rgba(255,255,255,2)',
                                                        display: "flex",
                                                        border: "1px solid #ccc",
                                                        overflow: "hidden",
                                                        marginLeft: '31%',
                                                    },
                                                    enlargedImageContainerDimensions: {
                                                        width: "180%",
                                                        height: "100%",
                                                    },
                                                    enlargedImageStyle: { objectFit: 'contain' },
                                                }}
                                            />
                                        </Grid>
                                        <Grid item xs={0.5} className={styles.productImages}>
                                        </Grid>
                                        <Grid item xs={2.4} className={`${styles.productImages} ${styles.productImageContainer}`}>
                                            <div className={styles.productSubData}>
                                                {getProductData?.variants.map((variant: any) => {
                                                    if (variant.color.name === selectedColor) {
                                                        return variant.color.assets.map((asset: string, index: number) => (
                                                            <img
                                                                key={index}
                                                                src={asset}
                                                                alt={`shopyglam-${index}`}
                                                                className={`${styles.productSubImg} ${asset === hoveredImage ? styles.hoveredBorder : ''}`}
                                                                onMouseEnter={() => handleThumbnailHover(asset)}
                                                                onClick={() => handleThumbnailClick(asset)}
                                                            />
                                                        ));
                                                    }
                                                    return null;
                                                })}
                                            </div>
                                        </Grid>
                                    </Grid>
                                </Box>
                            </Grid>
                            <Grid item xs={6.5} className='ml-6'>
                                <div className={`bgBlushPink ${styles.header}`}>
                                    <div className='flex pl-7 justify-around'>
                                        <div className='mr-1'>
                                            <Avatar alt="Remy Sharp" src={avatarIcon.src} sx={{ width: 30, height: 30 }} />
                                        </div>
                                        <div className='m-auto'>
                                            <p className={`fs-16 font-medium`}>{getProductData.name}</p>
                                        </div>
                                    </div>
                                    <MSButton
                                        size='small'
                                        color='bgRedMaroon'
                                        text='Following'
                                        className='ml-5 rounded-2xl px-6 h-7 fs-13'
                                    />
                                    <img
                                        src={shareIcon.src}
                                        aria-label='share'
                                        className='h-9 pr-3'
                                    />
                                </div>
                                <div className='mt-4 msBgGrayColor'>
                                    <div className='pr-4 pl-7 py-2'>
                                        <div>
                                            <p>
                                                <span className="">
                                                    {selectedSizeDetails && (
                                                        <span>
                                                            <span className='fs-16 font-semibold'>
                                                                &#8377;{selectedSizeDetails.sellingPrice}
                                                            </span>
                                                            <span className='px-2 fs-14'>
                                                                <s className='msGrayColor'>&#8377;{selectedSizeDetails.mrp}</s>
                                                            </span>
                                                            <span className="text-[#FF0000] fs-13">
                                                                &#8377;{calculateDiscountPercentage(selectedSizeDetails.sellingPrice, selectedSizeDetails.mrp)}
                                                                <span>% off</span>
                                                            </span>
                                                        </span>
                                                    )}
                                                </span>
                                            </p>
                                            <p className='fs-13'>
                                                {'black Mat with Boosted sound black Mat with Boosted sound'}
                                            </p>
                                            <hr className='my-3 msLightGrayColor' />
                                        </div>
                                        <div>
                                            <div>
                                                <p className="font-semibold text-lg">Colors</p>
                                                <div className="flex">
                                                    {productData.getProductById.variants.map((variant: any) => (
                                                        <div
                                                            key={variant.color.name}
                                                            className="flex items-center justify-center mr-4 cursor-pointer"
                                                            onClick={() => handleColorClick(variant.color.name, variant.color.assets)}
                                                        >
                                                            <Avatar
                                                                variant="rounded"
                                                                sx={{ width: 55, height: 80 }}
                                                                src={variant.color.assets[0]}
                                                                alt={variant.color.name}
                                                            />
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                            <div className='my-3'>
                                                <p className="fs-16 font-semibold">Size :</p>
                                                <div className="flex flex-wrap gap-2">
                                                    {productData.getProductById.variants.map((variant: any) => (
                                                        <React.Fragment key={variant.id}>
                                                            {variant.sizes.map((size: any) => (
                                                                <span key={size.id}
                                                                    className={`text-center  m-0 bg-gray-300 fs-15 font-medium rounded-full w-9 h-9 ${styles.sizeAlign}
                                                                  ${selectedSize && selectedSize.id === size.id ? 'border-2 border-solid border-[#32b5ff]' : 'border-gray-400'
                                                                        }`}
                                                                    onClick={() => handleSizeSelect(size)}
                                                                >
                                                                    {size.name}
                                                                </span>
                                                            ))}
                                                        </React.Fragment>
                                                    ))}
                                                </div>
                                            </div>
                                            <div className='my-3'>
                                                <p className='fs-16 font-semibold'>QTY :</p>
                                                <div className='my-2'>
                                                    <div style={{ display: 'flex', alignItems: 'center' }}>
                                                        <button
                                                            className={`${styles.qtyLeftRadius} h-8 border border-[#464646] px-2.5`}
                                                            onClick={handleDecrement}
                                                        >
                                                            -
                                                        </button>
                                                        <span
                                                            className='border border-[#464646] px-2.5 pt-1 h-8 text-center'
                                                        >
                                                            {count}
                                                        </span>
                                                        <button
                                                            className={`${styles.qtyRightRadius} h-8 border border-[#464646] px-2.5`}
                                                            onClick={handleIncrement}
                                                        >
                                                            +
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="flex gap-4 mt-6">
                                                <Button className={`flex h-9 gap-2 bgBlack px-4 py-2 rounded-full ${styles.wishlistAlign}`}>
                                                    <img
                                                        src={wishlistWhite.src}
                                                        className={styles.wishList}
                                                    />
                                                </Button>
                                                <div className='w-4/5 flex h-9 justify-around'>
                                                    <MSButton className={`flex rounded-full bgBlack font-semibold ${styles.addToCartAlign}`}
                                                        text='Add To Cart'
                                                        size='small'
                                                    />
                                                    <MSButton className={`h-9 font-semibold rounded-full ${styles.buyNowAlign}`}
                                                        text='Buy Now'
                                                        size='small'
                                                        color='bgRedMaroon'
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                        <hr className='my-4 msLightGrayColor' />
                                        <div className='w-4/5'>
                                            <p className='font-semibold fs-16'>Product Description</p>
                                            <p className='fs-13 font-medium text-justify'>
                                                {productData && getProductData.description}
                                            </p>
                                        </div>
                                        <hr className='my-3 msLightGrayColor' />
                                        <div className='w-4/5'>
                                            <p className='font-semibold fs-16'>Returns and Exchange</p>
                                            <p className='fs-13 font-medium text-justify'>
                                                Easy 30 days return and exchange. Return Policies may vary based on products and promotions.
                                                For full details on our Returns Policies, please
                                                Easy 30 days return and exchange. Return Policies may vary based on products and promotions.
                                                For full details on our Returns Policies, please
                                                &nbsp;
                                                <button className='textPurple'>click here</button>.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </Grid>
                        </Grid>
                    </Box>
                    <div>
                        <strong className='fs-20'>Rating & Review</strong>
                        <hr className='border-t-2 mt-2 mb-5 text-msGrayColor' />
                        <div className={`bgBlushPink ${styles.reviewData}`}>
                            <div className="px-3">
                                <div className="flex justify-start w-fit">
                                    <div className={`border-r-2 border-gray-400 border-solid  ${styles.reviewScore}`}>
                                        <p className="fs-30 font-medium textPurple">{'4.5'}/5</p>
                                        <div className='ml-3 pr-2'>
                                            <p className={`fs-12 font-semibold leading-3`}>Overall Rating</p>
                                            <p className="fs-12 font-semibold">{'1500'} Verify Rating</p>
                                        </div>
                                    </div>
                                    <div className='ml-3'>
                                        <p className={`fs-13 font-semibold ${styles.primary}`}>Write a Product Review</p>
                                        <MSButton
                                            text='Write Review'
                                            color='bgRedMaroon'
                                            className='h-7 px-4 fs-13 rounded-3xl mt-2'
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                        <br />
                        <div className={`msBgGrayColor mb-4 ${styles.ratingAlign}`}>
                            {getProductData.reviews.slice(0, showAllReviews ? undefined : reviewsToShowInitially).map((data: any, index: any) => (
                                <RatingAndReview
                                    key={index}
                                    comment={data.title}
                                    userName={`${data.author.firstName} ${data.author.lastName}`}
                                    reviewImg={data.images}
                                    starRating={data.rating}
                                    description={data.description}
                                    likes={data.likes.length}
                                    dislike={data.dislikes.length}

                                />
                            ))}
                            {getProductData.reviews.length > reviewsToShowInitially && (
                                <p className='font-medium fs-14 py-2 float-end textPurple cursor-pointer' onClick={toggleReviewVisibility}>
                                    {showAllReviews ? 'See less' : 'See more'}
                                </p>
                            )}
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
