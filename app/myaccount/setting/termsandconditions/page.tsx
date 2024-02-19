import React from 'react';
import termsConditionData from '../../../../data/termsAndCondition.json';
import SubHeader from '../../../../components/Shared/subheader/page';
import { termsAndCondition } from '../../../../core/constant';
import { Metadata } from 'next';
import { siteMetadata } from '@/data/siteMetadata';

const pageTitle = 'Terms and Conditions';

export const metadata: Metadata = {
    metadataBase: new URL(siteMetadata.siteUrl),
    title: {
      default: `${pageTitle}` ,
      template: `%s | ${siteMetadata.title}`,
    },
}

type SuperPoint = {
  superPoint: string;
};

type LastsPoint = {
  LPoint: string;
};

type SubPointItem = {
  subPoint: string;
  superPointList?: SuperPoint[];
  lastsPoint?: LastsPoint[];
};

type PointItem = {
  points?: string;
  subPointList: SubPointItem[];
};

type DataItem = {
  mainPoints: string;
  pointList?: PointItem[];
};

interface Data {
  data: DataItem[];
}

const toRoman = (num: number): string => {
  const romanNumerals = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV'];
  return romanNumerals[num - 1] || num.toString();
};

const TermsAndConditions: React.FC<Data> = () => {
  if (!termsConditionData || !Array.isArray(termsConditionData)) {
    return <div>No data available</div>;
  }

  return (
    <>
      <SubHeader title={termsAndCondition}/>
      <div className='p-3 fs-14 text-justify'>
        {termsConditionData.map((item, index) => (
          <div key={index}>
            <p className='indent-8'>{item.introduction}</p>
            <p className='my-3 text-lg'>{`${index + 1}. `}{item.mainPoints}</p>
            {
              item?.pointList?.map((subItem, subIndex) => (
                <div key={subIndex} className='mb-3'>
                   {subItem?.points ? <strong >{`${index + 1}.${subIndex + 1}. `}{subItem?.points}</strong> : ' '}
                  {
                    subItem.subPointList.map((subSubItem, subSubIndex) => (
                      <div key={subSubIndex} className='pl-3'>
                        <strong>{`${String.fromCharCode(97 + subSubIndex)}. `}</strong>{subSubItem.subPoint}
                        {
                          (subSubItem as { subPoint: string; superPointList: { superPoint: string }[] }).superPointList?.map((superPoint, superIndex) => (
                            <div key={superIndex} className='pl-3'>
                              <strong>{`${toRoman(superIndex + 1)}. `}</strong>{superPoint.superPoint}
                            </div>
                          ))
                        }
                      </div>
                    ))
                  }
                </div>
              ))
            }
          </div>
        ))}
      </div>
    </>
  );
};

export default TermsAndConditions;
