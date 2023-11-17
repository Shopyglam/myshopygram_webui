import React, { ReactNode, MouseEvent } from 'react';
import { AppBar, Toolbar, IconButton, Typography } from '@mui/material';
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import styles  from './style.module.css';

interface HeaderProps {
    title: string;                    // title is required field
    onBackClick: (event: MouseEvent<HTMLButtonElement>) => void;
}

const SubHeader: React.FC<HeaderProps> = ({ title, onBackClick }: HeaderProps) => {
    return (
        <AppBar className='w-full fixed'>
            <Toolbar className='bg-white text-black px-4'>
                <IconButton edge="start" color="inherit" onClick={onBackClick}>
                    <ChevronLeftIcon />
                </IconButton>
                <Typography variant="h6" className='font-bold'>
                    {title}
                </Typography>
            </Toolbar>
        </AppBar>
    );
};

export default SubHeader;


