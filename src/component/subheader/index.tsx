import React, { ReactNode, MouseEvent } from 'react';
import { AppBar, Toolbar, IconButton, Typography } from '@mui/material';
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import styles  from './style.module.css';
import { goBack } from '../../helpers/utilityFunctions';

interface HeaderProps {
    title?: string;                    // title is required field
    onBackClick?: (event: MouseEvent<HTMLButtonElement>) => void;
}

const SubHeader: React.FC<HeaderProps> = ({ title, onBackClick }: HeaderProps) => {
    return (
        <AppBar>
            <Toolbar className='bg-white text-black '>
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


