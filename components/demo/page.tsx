'use client'
import { useState, useEffect } from 'react';

const getWindowDimensions = () => {
    if (typeof window !== 'undefined') {
        const { innerWidth: width, innerHeight: height } = window;
        return {
            width,
            height
        };
    }
    return { width: 0, height: 0 };
};

export const useWindowDimensions = () => {
    const [windowDimensions, setWindowDimensions] = useState(getWindowDimensions());

    useEffect(() => {
        function handleResize() {
            setWindowDimensions(getWindowDimensions());
        }

        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    return windowDimensions;
};

export const normalize = (size: number) => {
    const scale = getWindowDimensions().width / 320;
    const newSize = size * scale;
    return Math.round(newSize);
};

export const reHeight = (value: number) => {
    return getWindowDimensions().height * value;
};

export const reWidth = (value: number) => {
    return getWindowDimensions().width * value;
};
