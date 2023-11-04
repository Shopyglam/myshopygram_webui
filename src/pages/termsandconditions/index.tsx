import React from 'react';
import termsAndCondition from '../../data/termsAndCondition.json';
import SubHeader from '../../component/subheader';

type DataItem = {
  id: number;
  headerName: string;
  email: string;
  body: string;
};

interface Data {
  data: DataItem[];
}

const handleBackClick = () =>{
  console.log('Back');
  
}

const TermsAndConditions: React.FC<Data> = () => {
  console.log(termsAndCondition);

  if (!termsAndCondition || !Array.isArray(termsAndCondition)) {
    return <div>No data available</div>;
  }

  return (
    <>
    <SubHeader title='Terms and Conditions' onBackClick={handleBackClick}/>        {/* Import Header component */}
      <div className='px-4 overflow-auto max-h-screen pt-20'>
        {termsAndCondition.map((item, index) => (
          <div key={index}>
            <p>{item.topData}</p>
            <h2>{item.id}</h2>
            <strong>{item.headerName}</strong>
            <p>{item.email}</p>
            <p>{item.body}</p>
          </div>
        ))}
      </div>
    </>
  );
};

export default TermsAndConditions;
