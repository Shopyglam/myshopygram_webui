import { MSButton } from "../../../../component/button";
import SubHeader from "../../../../component/subheader";
import { goBack } from "../../../../helpers/utilityFunctions";
import { useState } from "react";
import supportData from "../../../../data/support.json"

type DataItem = {
  title: string;
  points: string;
};

interface Data {
  data: DataItem[];
}

const Support = () => {
  const [randomNumber, setRandomNumber] = useState('010918');

  const generateRandomNumber = () => {
    const newRandomNumber = Math.floor(100000 + Math.random() * 900000);
    setRandomNumber(newRandomNumber.toString());
  };

  if (!supportData || !Array.isArray(supportData)) {
    return <div>No data available</div>;
  }
  return (
    <>
      <SubHeader title="Support" onBackClick={goBack} />
      <div className="text-center">
        <h4 className="text-center font-semibold my-4">Generate Your Token here:</h4>
        <MSButton
          text="Click To Generate Token"
          color="msSecondaryBgColor"
          size="medium"
          onClick={generateRandomNumber}
        />
        <h1 className="mt-8 underline font-semibold">{randomNumber}</h1>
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
