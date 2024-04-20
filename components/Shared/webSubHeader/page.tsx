'use client';
import React from 'react';
import { Toolbar, Typography } from '@mui/material';
import styles from './style.module.css';
import { useRouter } from 'next/navigation';
import Searchs from '@/components/Pages/search/page';

interface HeaderProps {
    title?: string;
}

const WebSubHeader: React.FC<HeaderProps> = ({ title = "Page Title" }: HeaderProps) => {
    const router = useRouter();

    return (
        <>
            <Toolbar className={`msCardBgColor text-black pr-2 ${styles.toolbarShadow}`}>
                <Typography variant="h6" className='font-bold flex'>
                    {title}
                </Typography>
                <div className={`flex-1 text-center`}>
                    <Searchs
                        text="Search..."
                        size="large"
                        className={`w-1/2 rounded-full bg-white `}
                    />
                </div>
            </Toolbar>
        </>
    );
};

export default WebSubHeader;
