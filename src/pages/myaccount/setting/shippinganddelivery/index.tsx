import React from 'react';
import shippingAndDelivery from '../../../../data/shippingAndDelivery.json';
import SubHeader from '../../../../component/subheader';

type DataItem = {
    description: string;
    subDescription: string;
    contactNumber: number;
    appLink: string;
};

const handleBackClick = () => {
}

const ShippingAndDelivery: React.FC = () => {
    if (!shippingAndDelivery || shippingAndDelivery.length === 0) {
        return <div>No data available</div>;
    }

    return (
        <>
            <SubHeader title='Shipping-and-delivery' onBackClick={handleBackClick} />
            <div className='px-4 overflow-auto max-h-screen pt-20'>
                {shippingAndDelivery.map((item, index) => (
                    <div key={index} className='fs-14'>
                        <div className='mb-5'>
                            <strong>{item.description}</strong>
                        </div>
                        <div className='text-justify indent-8'>
                            <span>{item.subDescription}</span>
                            &nbsp;
                            <span className='text-[#3abad9]'>{item.contactNumber}</span>
                            <span>&nbsp;or&nbsp;</span>
                            <span className='text-[#3abad9]'>{item.appLink}</span>
                        </div>
                    </div>
                ))}
            </div>
        </>
    );
};

export default ShippingAndDelivery;
