import React, { ReactNode, MouseEvent } from 'react';
import { AppBar, Toolbar, IconButton, Typography } from '@mui/material';
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import style  from './style.module.css';

interface HeaderProps {
    title?: string;
    onBackClick?: (event: MouseEvent<HTMLButtonElement>) => void;
}

const SubHeader: React.FC<HeaderProps> = ({ title, onBackClick }: HeaderProps) => {
    return (
        <AppBar position="static">
            <Toolbar className={style.tool}>
                <IconButton edge="start" color="inherit" onClick={onBackClick}>
                    <ChevronLeftIcon />
                </IconButton>
                <Typography variant="h6">
                    {title}
                </Typography>
            </Toolbar>
        </AppBar>
    );
};

export default SubHeader;


