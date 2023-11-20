import React from 'react';
import aboutUsData from '../../../data/aboutus.json';
import SubHeader from '../../../component/subheader';
import { goBack } from '../../../helpers/utilityFunctions';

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
      <SubHeader title='About-us' onBackClick={goBack} />
      <div className='px-4 overflow-auto max-h-screen pt-20 text-justify fs-14'>
        {aboutUsData.map((item, index) => (
          <div key={index}>
            <p className='mb-4 italic'>{item.title}</p>
            <p className='mb-6'>{item.description}</p>
            <p className='bg-[#3dc2ffe5] mb-4 text-base'>{item.subTitle}</p>
            {item.subTitleImg ? <img className='mb-4' src={item.subTitleImg} alt="shopygram" /> : ' '}
            <p className='indent-4'>{item.subDescription}</p>
          </div>
        ))}
      </div>
    </>
  );
};

export default TermsAndConditions;