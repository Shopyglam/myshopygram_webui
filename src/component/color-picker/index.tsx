import React from 'react';

interface ColorCircleProps {
    backgroundColor: string;
}

const ColorCircle: React.FC<ColorCircleProps> = ({ backgroundColor }) => (
    <div
        style={{
            width: '24px',
            height: '24px',
            borderRadius: '50%',
            backgroundColor,
            display: 'inline-block',
            marginRight: '15px',
        }}
    />
);

interface ColorPickerProps {
    color?: string;
}

export const ColorPicker: React.FC<ColorPickerProps> = ({ color = 'red' }) => (
    <ColorCircle backgroundColor={color} />
);

export default ColorPicker;
