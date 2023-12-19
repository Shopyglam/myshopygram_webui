import React from 'react';

interface SizeCircleProps {
    size: string;
}

const SizePicker: React.FC<SizeCircleProps> = ({ size }) => (
    <div
        style={{
            width: '24px',
            height: '24px',
            display: 'inline-block',
            marginRight: '15px',
        }}
    >
        <p className='text-center leading-6 m-0 bg-gray-300 fs-12 font-medium'>
            {size}
        </p>
    </div>
);

export default SizePicker;
