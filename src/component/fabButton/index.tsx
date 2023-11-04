import React from 'react';
import { Box, Fab } from '@mui/material';

interface DynamicFabInterface {
    color?: 'msPrimaryBgColor' | 'msSecondaryBgColor';
    size?: "small" | "medium" | "large";
    iconName: React.ReactNode;    // Icon is Required
    onClick?: () => void;
    ariaLabel?: string;
}
export const DynamicFabButton: React.FC<DynamicFabInterface> = (
    {
        iconName,
        onClick = () => { },
        color = "msPrimaryBgColor",
        size = "large",
        ariaLabel = "iconName",
    }
) => {
    return (
        <>
            <Box>
                <Fab
                    className={`${color} !important`}
                    size={size}
                    aria-label={ariaLabel}
                    onClick={onClick}
                >
                    {iconName}
                </Fab>
            </Box>
        </>
    )
}