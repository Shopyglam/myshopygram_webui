// 'use client'
import React from 'react';
import { Box, Fab } from '@mui/material';
import { PlusIcon } from '../MUI-icons/page';

interface DynamicFabInterface {
    color?: 'msPrimaryBgColor' | 'msSecondaryBgColor';
    size?: "small" | "medium" | "large";
    iconName?: React.ReactNode | React.ComponentType;   
    onClick?: () => void;
    ariaLabel?: string;
    className?: string;
}

export const DynamicFabButton: React.FC<DynamicFabInterface> = (
    {
        iconName = PlusIcon,
        onClick = () => { },
        color = "msPrimaryBgColor",
        size = "large",
        ariaLabel = "iconName",
        className = ''
    }
) => {
    return (
        <>
            <Box>
                <Fab
                    className={`${color} ${className} !important `}
                    size={size}
                    aria-label={ariaLabel}
                    onClick={onClick}
                >
                    {typeof iconName === 'function' ? <PlusIcon /> : iconName}
                </Fab>
            </Box>
        </>
    )
}
