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
    reviewImg?: string[];
    description?:string;
    commentDate?: string;
    likes?:number;
    dislike?:number;
    onClick?: () => void;
}

const productPost = () => { };
export const RatingAndReview: React.FC<DynamicProps> = (
    {
        starRating = 3,
        userName = 'Shopyglam',
        comment = 'The T-shirt was good..Just as it was in the product details..Good fit. Worth the money spent.',
        reviewImg = ['https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/27_16958196854973_shopygram_image.jpg'],
        description = 'Good',
        commentDate = '06/12/23',
        likes = 0,
        dislike = 0,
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
                            <div className={styles.reviewImagesContainer}>
                                {reviewImg.map((imgUrl, index) => (
                                    <img key={index} src={imgUrl} alt={`Review Image ${index}`} className={styles.reviewImgAlign} />
                                ))}
                            </div>
                            <p className='fs-13 msGrayColor indent-2'>{description}</p>
                        </Grid>
                        <Grid item xs={1.5} >
                            <p className='fs-13 font-bold float-end'>{commentDate}</p>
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
                                <div className='float-end flex'>
                                    <div>
                                        <span className='mx-3'><ThumbUpOutlinedIcon className='fs-18' /></span>
                                        <p className='mx-3 fs-13 msGrayColor'>{likes}</p>
                                    </div>
                                    <div>
                                        <span className='mx-3'><ThumbDownOffAltOutlinedIcon className='fs-18' /></span>
                                        <p className='mx-3 fs-13 msGrayColor'>{dislike}</p>
                                    </div>
                                </div>
                            </Box>

                        </Grid>
                    </Grid>
                </Box>
            </div>
        </>
    );
}