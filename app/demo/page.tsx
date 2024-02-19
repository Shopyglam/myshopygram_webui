'use client'

import React, { useEffect, useState } from 'react';
import { normalize, reHeight, reWidth } from '../../components/demo/page';

const ExamplePage: React.FC = () => {
    const [windowDimensions, setWindowDimensions] = useState({ width: 0, height: 0 });

    useEffect(() => {
        const getWindowDimensions = () => {
            const { innerWidth: width, innerHeight: height } = window;
            return { width, height };
        };

        const handleResize = () => {
            setWindowDimensions(getWindowDimensions());
        };

        setWindowDimensions(getWindowDimensions());
        window.addEventListener('resize', handleResize);

        return () => window.removeEventListener('resize', handleResize);
    }, []);

    return (
        <div>
            <h1 style={{ fontSize: `${normalize(20, windowDimensions.width)}px` }}> Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Dolorem odit sed tempore iusto perferendis. Architecto, pariatur ipsum.
                Eum eveniet beatae maxime laudantium officiis dicta incidunt debitis tempora, ipsam quas,
                dolorum saepe deleniti. Consectetur veritatis optio temporibus architecto fuga adipisci facilis porro cum,
                laborum neque alias, maiores placeat molestiae nostrum praesentium fugit natus ut consequuntur. Itaque. </h1>
            <div className='hidden'>
                <p>Window width: {windowDimensions.width}</p>
                <p>Window height: {windowDimensions.height}</p>
                <p>Normalized text size {normalize(15, windowDimensions.width)}</p>
                <p>Responsive height for value 0.5: {reHeight(0.5, windowDimensions.height)}</p>
                <p>Responsive width for value 0.5: {reWidth(0.5, windowDimensions.width)}</p>
            </div>
        </div>
    );
};

export default ExamplePage;
