'use client';
import * as React from 'react';
import styles from './style.module.css'
import { Divider, Avatar, List, ListItem, ListItemAvatar, ListItemText } from '@mui/material';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import ThumbUpOutlinedIcon from '@mui/icons-material/ThumbUpOutlined';
import ThumbDownOffAltOutlinedIcon from '@mui/icons-material/ThumbDownOffAltOutlined';
import avatarIcon from '../../public/icons/favicon.png'
import Rating from '@mui/material/Rating';

interface DynamicProps {
    rating?: string;
    starRating?: number;
    verifyRating?: string;
    userImg?: string;
    userName?: string;
    comment?: string;
    commentData?: string;
    onClick?: () => void;
}

const productPost = () => { };
export const RatingAndReview: React.FC<DynamicProps> = (
    {
        rating = '4.5',
        starRating = 3,
        verifyRating = '1000',
        userImg = 'avatarIcon',
        userName = 'Shopygram',
        comment = 'The T-shirt was good..Just as it was in the product details..Good fit. Worth the money spent.',
        commentData = '06/12/23',
        onClick = () => { },
    }) => {

    return (
        <>
            <div>
                <strong>Rating & Review</strong>
                <hr className='border-t-2 mb-3 text-msGrayColor' />
                <div className='h-20 mslightBlueBgColor'>
                    <div className="px-3 py-3">
                        <div className="flex justify-start w-fit">
                            <div>
                                <p className="fs-24 font-medium">{rating}/5</p>
                            </div>
                            <div className='ml-1 border-r-2 border-gray-400 border-solid pr-1'>
                                <p className={`fs-12 font-normal mt-2.5 ${styles.primaryStyle}`}>Overall Rating</p>
                                <p className="fs-12 msGrayColor">{verifyRating} Verify Rating</p>
                            </div>
                            <div className='ml-3'>
                                <p className={`fs-12 font-normal msGrayColor ${styles.primary}`}>Write a Product Review</p>
                                <p className="fs-12 border-1 border-solid border-gray-500 w-fit py-0.5 px-2 text-[#385F69] font-bold">
                                    Write Review
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
                <hr className='border-t-2 my-3 text-msGrayColor' />
                <div>
                    <Box sx={{ flexGrow: 1 }}>
                        <Grid container spacing={2}>
                            <Grid item xs={2.5}>
                                <List className='p-0'>
                                    <ListItem className='p-0'>
                                        <ListItemAvatar>
                                            <Avatar src={avatarIcon.src} sx={{ width: 35, height: 35 }} />
                                        </ListItemAvatar>
                                        <ListItemText
                                            primary={<span className='fs-14 font-medium'>{userName}</span>}
                                            secondary={<span className='fs-12'>{'Verified Buyers'}</span>}
                                        />
                                    </ListItem>
                                </List>
                            </Grid>
                            <Grid item xs={8}>
                                <strong className='fs-12'>{comment}</strong>
                                <Box
                                    sx={{ '& > legend': { mt: 2 }, }}
                                >
                                    <Rating 
                                        name="read-only" 
                                        value={starRating} 
                                        readOnly 
                                        size="small" 
                                        sx={{ color: '#385f69' }} 
                                    />
                                </Box>
                                <span><ThumbUpOutlinedIcon className='fs-18' /></span>
                                <span className='ml-3'><ThumbDownOffAltOutlinedIcon className='fs-18' /></span>
                            </Grid>
                            <Grid item xs={1.5} className='text-center'>
                                <p className='fs-12 font-bold'>{commentData}</p>
                            </Grid>
                        </Grid>
                    </Box>
                </div>
                <p className='font-medium fs-14 py-2'>See more</p>
            </div>
            <hr className='border-t-2 my-3 text-msGrayColor' />
        </>
    );
}