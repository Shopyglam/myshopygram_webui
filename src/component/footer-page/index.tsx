import React from 'react';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import { learnMore, legal } from '../../core/navigationConstants';
import appleLogo from '../../public/icons/apple_360.png';
import googlePlay from '../../public/icons/googal_play_360.png';
import styles from './style.module.css';

export const FooterPage = () => {
    return (
        <>
            <hr />
            <div className='px-9'>
                <div className=' mt-3'>
                    <div className='flex'>
                        <div className='fs-14 leading-8'>
                            <p className='fs-15 font-bold'>
                                Learn More
                            </p>
                            {
                                learnMore.map((links, index) => (
                                    <p key={index}>{links.title}</p>
                                ))
                            }
                        </div>
                        <div className='fs-14 leading-8'>
                            <p className='fs-15 font-bold'>
                                Legal
                            </p>
                            {
                                legal.map((links, index) => (
                                    <p key={index}>{links.title}</p>
                                ))
                            }
                        </div>
                        <div className='fs-14'>
                            <p className='fs-15 font-bold'>
                                Download
                            </p>
                            <img src={googlePlay.src} className={styles.iconsApp} alt="play Store" />
                            <img src={appleLogo.src} className={`mt-2 ${styles.iconsApp}`} alt="apple Store" />
                            <p className='fs-15 font-bold mt-2'>Follow us on:</p>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};
