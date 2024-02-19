'use client'
// src/components/windowUtils.tsx

export const normalize = (size: number, width: number) => {
    const scale = width / 320;
    const newSize = size * scale;
    return Math.round(newSize);
};

export const reHeight = (value: number, height: number) => {
    return height * value;
};

export const reWidth = (value: number, width: number) => {
    return width * value;
};
