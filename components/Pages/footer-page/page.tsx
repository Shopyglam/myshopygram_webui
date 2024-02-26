'use client';
import React from 'react';
import { useRouter } from 'next/navigation';
import appleLogo from '@/public/icons/apple_360.png';
import googlePlay from '@/public/icons/googal_play_360.png';
import facebook from '@/public/icons/Facebook.svg';
import linkedIn from '@/public/icons/in icon.svg';
import instagram from '@/public/icons/instagram.svg';
import styles from './style.module.css';
import { learnMore, legal } from '@/core/navigationConstants';

export const FooterPage = () => {
  const router = useRouter(); 

  const handleNavigation = (path: string) => {
    router.push(path);
  };

  return (
    <>
      <hr className='msLightGrayColor'/>
      <div className='px-9'>
        <div className='mt-3'>
          <div className='flex justify-between'>
            <div className='fs-14 leading-8'>
              <p className='font-bold'>Learn More</p>
              {learnMore.map((links, index) => (
                <p key={index} onClick={() => handleNavigation(links.path)} className='cursor-pointer my-4'>
                  {links.title}
                </p>
              ))}
            </div>
            <div className='fs-14 leading-8'>
              <p className='font-bold'>Legal</p>
              {legal.map((links, index) => (
                <p key={index} onClick={() => handleNavigation(links.path)} className='cursor-pointer my-4'>
                  {links.title}
                </p>
              ))}
            </div>
            <div className='fs-14'>
              <p className='font-bold mb-4'>Download</p>
              <img src={googlePlay.src} className={styles.iconsApp} alt='play Store' />
              <img src={appleLogo.src} className={`mt-4 ${styles.iconsApp}`} alt='apple Store' />
              <p className='font-bold mt-4'>Follow us on:</p>
               <div className='flex mt-4'>
               <img src={facebook.src} className='cursor-pointer w-10 h-8' alt='facebook' />
               <img src={instagram.src} className='cursor-pointer w-10 h-8' alt='instagram' />
               <img src={linkedIn.src} className='cursor-pointer w-10 h-8' alt='linkedIn' />
               </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
