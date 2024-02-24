import React from 'react';
import aboutUsData from '../../../data/aboutus.json';
import SubHeader from '../../../components/Shared/subheader/page';
import { about_us } from '../../../core/constant';
import { Metadata } from 'next';
import { siteMetadata } from '@/data/siteMetadata';
import { genPageMetadata } from '@/app/seo';

const pageTitle = 'About-us';

export const metadata: Metadata = genPageMetadata({
  title: pageTitle,
  description: 'page description',
})

type DataItem = {
  id: number;
  headerName: string;
  email: string;
  body: string;
};

interface Data {
  data: DataItem[];
}

const TermsAndConditions: React.FC<Data> = () => {
  if (!aboutUsData || !Array.isArray(aboutUsData)) {
    return <div>No data available</div>;
  }

  return (
    <>
      <SubHeader title={about_us}/>
      <div className='p-3 fs-14'>
        {aboutUsData.map((item, index) => (
          <div key={index}>
            <p className='mb-4 italic'>{item.title}</p>
            <p className='mb-6'>{item.description}</p>
            <p className='bg-[#3dc2ffe5] mb-4 text-base'>{item.subTitle}</p>
            {item.subTitleImg ? <img className='mb-4' src={item.subTitleImg} alt="shopyglam" /> : ' '}
            <p className='indent-4'>{item.subDescription}</p>
          </div>
        ))}
      </div>
    </>
  );
};

export default TermsAndConditions;