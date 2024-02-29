import * as React from 'react';
import styles from './style.module.css'
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import ThumbUpOutlinedIcon from '@mui/icons-material/ThumbUpOutlined';
import ThumbDownOffAltOutlinedIcon from '@mui/icons-material/ThumbDownOffAltOutlined';
import Rating from '@mui/material/Rating';
import rightMark from '../../../public/icons/rightMark.png'
import verifySign from '../../../public/icons/verifySign.svg'
interface DynamicProps {
    starRating?: number;
    userName?: string;
    comment?: string;
    reviewImg?: string;
    commentData?: string;
    onClick?: () => void;
}

const productPost = () => { };
export const RatingAndReview: React.FC<DynamicProps> = (
    {
        starRating = 3,
        userName = 'Shopyglam',
        comment = 'The T-shirt was good..Just as it was in the product details..Good fit. Worth the money spent.',
        reviewImg = 'https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/27_16958196854973_shopygram_image.jpg',
        commentData = '06/12/23',
        onClick = () => { },
    }) => {

    return (
        <>
            <div className='mb-6 py-4'>
                <Box sx={{ flexGrow: 1 }}>
                    <Grid container spacing={2}>
                        <Grid item xs={2.5}>
                            <p className='fs-13 font-medium'>{userName}</p>
                            <div className='flex'>
                                <img src={verifySign.src}
                                    alt="right" className={`${styles.verifySign}`}
                                />
                                &nbsp;
                                <p className='fs-11 mediumGray'>{'Verified Buyers'}</p>
                            </div>
                        </Grid>
                        <Grid item xs={8}>
                            <strong className='fs-13'>{comment}</strong>
                            <img src={reviewImg} alt="" className={styles.reviewImgAlign} />
                        </Grid>
                        <Grid item xs={1.5} >
                            <p className='fs-13 font-bold float-end'>{commentData}</p>
                            <Box
                                sx={{ '& > legend': { mt: 2 }, }}
                                className='float-end'
                            >
                                <Rating
                                    name="read-only"
                                    value={starRating}
                                    readOnly
                                    size="small"
                                    sx={{ color: '#7D2C42' }}
                                />
                            </Box>
                            <div className='float-end'>
                                <span><ThumbUpOutlinedIcon className='fs-18' /></span>
                                <span className='ml-3'><ThumbDownOffAltOutlinedIcon className='fs-18' /></span>
                            </div>
                        </Grid>
                    </Grid>
                </Box>
            </div>
        </>
    );
}