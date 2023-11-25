import React, { MouseEvent } from 'react';
import { AppBar, Toolbar, IconButton, Typography } from '@mui/material';
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import styles from './style.module.css';
import { goBackPage } from '../../helpers/utilityFunctions';
import { useRouter } from 'next/router'; 

interface HeaderProps {
    title?: string;
}

const SubHeader: React.FC<HeaderProps> = ({ title = "Page Title" }: HeaderProps) => {
    const router = useRouter(); 

    return (
        <>
            <div className={styles.shadowBottom}>
                <Toolbar className='bg-white text-black '>
                    <IconButton edge="start" color="inherit" onClick={() => goBackPage(router)}>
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
