'use client';
import React, { useState } from 'react';

interface ColorCircleProps {
    backgroundColor: string;
    selected?: boolean;
    onClick?: () => void;
}

const ColorCircle: React.FC<ColorCircleProps> = ({ backgroundColor, selected, onClick }) => {

    return (
        <div
            onClick={onClick}
            style={{
                width: '24px', 
                height: '24px', 
                borderRadius: '50%',
                backgroundColor,
                display: 'inline-block',
                marginRight: '15px',
                border: selected ? '1px solid black' : 'none',
            }}
        />
    );
};

interface ColorPickerProps {
    color?: string;
    onSelectColor?: (color: string) => void;
    selectedColor?: string;
}

export const ColorPicker: React.FC<ColorPickerProps> = ({ color = 'red', onSelectColor, selectedColor }) => {
    const handleClick = () => {
        if (onSelectColor) {
            onSelectColor(color);
        }
    };

    return (
        <ColorCircle
            backgroundColor={color}
            selected={color === selectedColor}
            onClick={handleClick}
        />
    );
};