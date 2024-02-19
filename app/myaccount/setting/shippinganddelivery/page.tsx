import React from 'react';
import shippingAndDelivery from '../../../../data/shippingAndDelivery.json';
import SubHeader from '../../../../components/Shared/subheader/page';
import { shippingDelivery } from '../../../../core/constant';
import { Metadata } from 'next';
import { siteMetadata } from '@/data/siteMetadata';

const pageTitle = 'Shipping-and-delivery';

export const metadata: Metadata = {
    metadataBase: new URL(siteMetadata.siteUrl),
    title: {
      default: `${pageTitle}` ,
      template: `%s | ${siteMetadata.title}`,
    },
}

type DataItem = {
    description: string;
    subDescription: string;
    contactNumber: number;
    appLink: string;
};

const ShippingAndDelivery: React.FC = () => {
    if (!shippingAndDelivery || shippingAndDelivery.length === 0) {
        return <div>No data available</div>;
    }

    return (
        <>
            <SubHeader title={shippingDelivery}/>
            <div className='p-3 fs-14'>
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
