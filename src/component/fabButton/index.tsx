import React from 'react';
import { Box, Fab } from '@mui/material';

interface DynamicFabInterface {
    color?: "inherit" | "primary" | "secondary";
    size?: "small" | "medium" | "large";
    iconName: React.ReactNode;    // Icon is Required
    onClick?: () => void;
    ariaLabel?: string;
}
export const DynamicFabButton: React.FC<DynamicFabInterface> = (
    {
        iconName,
        onClick = () => { },
        color = "primary",
        size = "large",
        ariaLabel = "iconName",
    }
) => {
    return (
        <>
            <Box>
                <Fab
                    color={color}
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