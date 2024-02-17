'use client'
import React from 'react';
import { normalize, reHeight, reWidth, useWindowDimensions } from '../../components/demo/page'

const ExamplePage = () => {
    const { width, height } = useWindowDimensions();

    return (
        <div>
            <h1 style={{ fontSize: `${normalize(20)}px` }}> Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Dolorem odit sed tempore iusto perferendis. Architecto, pariatur ipsum.
                Eum eveniet beatae maxime laudantium officiis dicta incidunt debitis tempora, ipsam quas,
                dolorum saepe deleniti. Consectetur veritatis optio temporibus architecto fuga adipisci facilis porro cum,
                laborum neque alias, maiores placeat molestiae nostrum praesentium fugit natus ut consequuntur. Itaque. </h1>
            <div className='hidden'>
                <p>Window width: {width}</p>
                <p>Window height: {height}</p>
                <p>Normalized text size {normalize(15)}</p>
                <p>Responsive height for value 0.5: {reHeight(0.5)}</p>
                <p>Responsive width for value 0.5: {reWidth(0.5)}</p>
            </div>
        </div>
    );
};

export default ExamplePage;
