import { MSButton } from "../../../../components/button/page";
import SubHeader from "../../../../components/subheader/page";
import { useState } from "react";
import supportData from "../../../../data/support.json"
import { support } from "../../../../core/constant";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: 'Support page',
  description: 'This is support Page',
}

type DataItem = {
  title: string;
  points: string;
};

interface Data {
  data: DataItem[];
}

const Support = () => {

  const generateRandomNumber = () => {
  };

  if (!supportData || !Array.isArray(supportData)) {
    return <div>No data available</div>;
  }
  return (
    <>
      <SubHeader title={support}/>
      <div className="text-center">
        <h4 className="text-center font-semibold my-4">Generate Your Token here:</h4>
        <MSButton
          text="Click To Generate Token"
          color="msSecondaryBgColor"
          size="medium"
          // onClick={generateRandomNumber}
        />
        <h1 className="mt-8 underline font-semibold">{55555}</h1>
      </div>
      <div className="text-gray-500 px-4 text-justify text-sm">
        {
          supportData.map((item, index) => (
            <div key={index}>
              <h3 className="text-center my-6 underline">{item.title}</h3>
              {item.supportData.map((subItem, subIndex) => (
                <div key={subIndex}>
                  <p><strong>{subIndex + 1}</strong>. {subItem.points}</p>
                </div>
              ))}
            </div>
          ))
        }
      </div>
    </>
  );
};
export default Support;
