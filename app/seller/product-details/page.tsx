import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import { ColorPicker } from '../../../components/color-picker/page';
import SizePicker from '../../../components/size-picker/page';
import { MSButton } from '../../../components/button/page';
import styles from './style.module.css'
import { RatingAndReview } from '../../../components/Rating-and-review/page';
import { IconButton } from '@mui/material';
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import { Avatar } from '@mui/material';
import avatarIcon from '../../../public/icons/favicon.png'
import shareIcon from '../../../public/icons/share.svg'
import React, { useRef, useState } from 'react';

const imageURLs = [
    "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/27_16958196854973_shopygram_image.jpg",
    "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/73_16971924661039_shopygram_image.webp",
    "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/27_16958196852261_shopygram_image.jpg",
    "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/111_16983895548877_shopygram_image.webp",
    "https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/111_16983895552148_shopygram_image.webp",
];

const ProductDetail = () => {
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [count, setCount] = useState(0);
  const [selectedImage, setSelectedImage] = useState(imageURLs[0]);


    const handleColorSelection = (color: string) => {
        setSelectedColor(color);
    };

    const handleIncrement = () => {
        setCount((prevCount) => prevCount + 1);
    };

    const handleDecrement = () => {
        if (count > 0) {
            setCount((prevCount) => prevCount - 1);
        }
    };
    const handleThumbnailClick = (image: string) => {
        setSelectedImage(image);
    };

    return (
        <div>
            <div className={`h-16 mslightBlueBgColor mb-2.5 pl-10 ${styles.header}`}>
                <IconButton edge="start" color="inherit">
                    <ChevronLeftIcon className='text-3xl' />
                </IconButton>
                <div className='flex'>
                    <div className='mr-1'>
                        <Avatar src={avatarIcon.src} />
                    </div>
                    <div className='m-auto'>
                        <p className={`fs-13 font-medium`}>{'The Fancy Label'}</p>
                        <p className='fs-12 msGrayColor leading-none'>@{'Kashi Jeure'}</p>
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
                    className='h-7 ml-3'
                />
            </div>
            <div className='px-16'>
                <Box sx={{ flexGrow: 1 }}>
                    <Grid container spacing={2}>
                        <Grid item xs={5}>
                            <div className='w-4/5'>
                                <img
                                    src={selectedImage}
                                    alt="Shopygram"
                                    className={styles.productImg}
                                />
                                <div className='mt-2'>
                                    <div className='w-1/5 flex justify-between'>
                                        {imageURLs.map((image, index) => (
                                            <img
                                                key={index}
                                                src={image}
                                                className={styles.productSubImg}
                                                alt={`shopygram-${index}`}
                                                onClick={() => handleThumbnailClick(image)}
                                            />
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </Grid>
                        <Grid item xs={7}>
                            <div className='pl-1.5'>
                                <p className='font-bold'>{'JENNI KAYNE'}</p>
                                <p className='fs-13'>{'Mens Thermal Crewneck'}</p>
                                <p>
                                    <span className="">
                                        <span>
                                            <strong>
                                                &#8377;{'1000'}
                                            </strong>
                                        </span>
                                        <span className='px-3'>
                                            <s className='msGrayColor'>&#8377;{'500'}</s>
                                        </span>
                                        <span className="text-[#FF0000]">
                                            &#8377;{'50'}<span>&#37; off</span>
                                        </span>
                                    </span>
                                </p>
                            </div>
                            <hr className='my-2.5' />
                            <div className='pl-1.5'>
                                <div>
                                    <p className='font-medium'>Color :</p>
                                    <div className='my-2'>
                                        <div>
                                            <ColorPicker color="red" onSelectColor={handleColorSelection} selectedColor={selectedColor} />
                                            <ColorPicker color="Yellow" onSelectColor={handleColorSelection} selectedColor={selectedColor} />
                                            <ColorPicker color="Gray" onSelectColor={handleColorSelection} selectedColor={selectedColor} />
                                            <ColorPicker color="Black" onSelectColor={handleColorSelection} selectedColor={selectedColor} />
                                            <ColorPicker color="green" onSelectColor={handleColorSelection} selectedColor={selectedColor} />
                                        </div>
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
                                <div className='pt-4 flex'>
                                    <div className='w-1/2 px-3'>
                                        <MSButton
                                            className={`text-black w-full ${styles.wishlistBGColor}`}
                                            text='Wishlist'
                                            size='small'
                                        />
                                    </div>
                                    <div className='w-1/2 px-3'>
                                        <MSButton
                                            className='w-full'
                                            text='Add to Cart'
                                            size='small'
                                            color='msSecondaryBgColor'
                                        />
                                    </div>
                                </div>
                            </div>
                            <hr className='border-t-2 my-3 text-msGrayColor' />
                            <div className='pl-3'>
                                <p className='font-semibold fs-14'>Product Description</p>
                                <p className='fs-12 font-medium'>
                                    {'Black dark wash 5-pocket mid-rise jeans, clean look with no fade, has a button and zip closure, waistband with belt loops'}
                                </p>
                            </div>
                            <hr className='border-t-2 my-3 text-msGrayColor' />
                            <div className='pl-3'>
                                <p className='font-semibold fs-14'>Returns and Exchange</p>
                                <p className='fs-12 font-medium'>
                                    Easy 30 days return and exchange. Return Policies may vary based on products and promotions.
                                    For full details on our Returns Policies, please
                                    &nbsp;
                                    <button className='text-[#32B5FF]'>click here</button>.
                                </p>
                            </div>
                        </Grid>
                    </Grid>
                </Box>
                <div className='my-3'>
                    <RatingAndReview />
                </div>
                <div>
                    {/* CARD */}
                </div>
            </div>
        </div>
    );
};

export default ProductDetail;
