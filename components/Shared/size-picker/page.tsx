import React from 'react';
import  styles  from './style.module.css'

interface SizeCircleProps {
    size: string;
}

const SizePicker: React.FC<SizeCircleProps> = ({ size }) => (
    <div
        style={{
            display: 'inline-block',
            marginRight: '15px',
        }}
    >
        <p 
        className={`text-center  m-0 bg-gray-300 fs-12 font-medium border-r rounded-full w-8 h-8 ${styles.sizeAlign}`}>
            {size}
        </p>
    </div>
);

export default SizePicker;
