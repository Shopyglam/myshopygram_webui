import React from 'react';
import SubHeader from '../../../../components/Shared/subheader/page';
import styles from './style.module.css';
import { privacy_Policy } from '../../../../core/constant';
import { Metadata } from 'next';
import { siteMetadata } from '@/data/siteMetadata';
const privacyPolicyData: DataItem[] = require('../../../../data/privacyPolicy.json');

const pageTitle = 'Privacy policy';

export const metadata: Metadata = {
    metadataBase: new URL(siteMetadata.siteUrl),
    title: {
      default: `${pageTitle}` ,
      template: `%s | ${siteMetadata.title}`,
    },
}

type DataItem = {
    updateData: string;
    descriptionOne: string;
    descriptionTwo: string;
    descriptionThree: string;
    intro: string;
    point?: string;
    subPointsList?: {
        subPoint: string;
        subSubPointList?: {
            "sub-subPoint": string;
            superPointList?: {
                superPoint: string;
            }[];
        }[];
    }[];
};


interface Data {
    data: DataItem[];
}

const handleBackClick = () => {
    console.log('Back');

}

const privacyPolicy: React.FC<Data> = () => {
    if (!privacyPolicyData || !Array.isArray(privacyPolicyData)) {
        return <div>No data available</div>;
    }

    return (
        <>
            <SubHeader title={privacy_Policy}/>
            <div className='p-3 fs-14'>

                {privacyPolicyData.map((item, index) => (
                    <div key={index} className='text-justify'>
                        <p className='mb-4 italic'>
                            {item.updateData}
                        </p>
                        <p className={styles.description}>
                            {item.descriptionOne}
                        </p>
                        <p className={styles.description}>
                            {item.descriptionTwo}
                        </p>
                        <p className={styles.description}>
                            {item.descriptionThree}
                        </p>
                        {item.point !== undefined ? (
                            <p className='text-lg'>{`${index + 0}. ${item.point}`}</p>
                        ) : null}
                        <p className='mb-3'>{item.intro}</p>
                        {item.subPointsList?.map((subItem, subIndex) => (
                            <div key={subIndex}>
                                <p className='mb-3'><strong>{`${index + 0}.${subIndex + 1}.`}</strong>{subItem.subPoint}</p>
                                {subItem.subSubPointList?.map((subSubItem, subSubIndex) => (
                                    <div key={subSubIndex}>
                                        <p className='mb-3'>
                                            <strong>{`${index + 0}.${subIndex + 1}.${subSubIndex + 1}.`}</strong>{" "}
                                            {subSubItem["sub-subPoint"]}
                                        </p>
                                        {subSubItem.superPointList?.map((superItem, superIndex) => (
                                            <div key={superIndex}>
                                                <p className='mb-3'>
                                                    <strong>{`${String.fromCharCode(97 + superIndex)}.`}</strong>{" "} {superItem.superPoint}
                                                </p>
                                            </div>
                                        ))}
                                    </div>
                                ))}
                            </div>
                        ))}
                    </div>
                ))}
            </div>
        </>
    );
};

export default privacyPolicy;