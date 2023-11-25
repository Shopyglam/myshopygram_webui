import React, { MouseEvent } from 'react';
import { AppBar, Toolbar, IconButton, Typography } from '@mui/material';
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import styles from './style.module.css';
import { goBack } from '../../helpers/utilityFunctions';

interface HeaderProps {
    title?: string;
    onBackClick?: (event: MouseEvent<HTMLButtonElement>) => void;
}

const SubHeader: React.FC<HeaderProps> = ({ title = "Page Title", onBackClick }: HeaderProps) => {
    return (
        <>
            <div className={styles.shadowBottom}>
                <Toolbar className='bg-white text-black '>
                    <IconButton edge="start" color="inherit" onClick={onBackClick}>
                        <ChevronLeftIcon className='text-3xl' />
                    </IconButton>
                    <Typography variant="h6" className='font-bold'>
                        {title}
                    </Typography>
                </Toolbar>
            </div>
        </>
    );
};

export default SubHeader;


