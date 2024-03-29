'use client'
import { Button } from "@mui/material";
import { useState, useEffect } from "react";

interface SelectedSizes {
  [key: string]: string;
}

interface FormData {
  selectedSizes: SelectedSizes;
}

const Sizes: React.FC = () => {
  const [selectedSizes, setSelectedSizes] = useState<SelectedSizes>({});
  const [formData, setFormData] = useState<FormData>({ selectedSizes: {} });

  useEffect(() => {
    const existingFormData = JSON.parse(localStorage.getItem("formData") || "{}");
    setFormData(existingFormData);
    setSelectedSizes(existingFormData.selectedSizes || {});
  }, []);

  const handleSelectSize = (size: string) => {
    setSelectedSizes(prevSizes => {
      const updatedSizes = { ...prevSizes };
      if (updatedSizes[size]) {
        delete updatedSizes[size];
      } else {
        updatedSizes[size] = size;
      }
      return updatedSizes;
    });
  };

  const handleNextButtonClick = () => {
    const updatedFormData = { ...formData, selectedSizes };
    localStorage.setItem('formData', JSON.stringify(updatedFormData));
    console.log('Next button clicked');
    window.location.href = '/seller/add-product/price-control';
  };

  const ageRanges = [
    '1Y - 2Y', '2Y - 3Y', '3Y - 4Y', '4Y - 5Y', '5Y - 6Y', '6Y - 7Y',
    '7Y - 8Y', '8Y - 9Y', '9Y - 10Y', '10Y - 11Y', '11Y - 12Y',
    '12Y - 13Y', '13Y - 14Y', '14Y - 15Y', '15Y - 16Y', '16Y - 17Y',
    '17Y - 18Y', '18Y & Above'
  ];
  
  return (
    <>
      <div>
        <h2 className="text-lg font-semibold">Select Size</h2>
        <div className="mt-6">
          <h3 className="font-medium">Age - Years</h3>
          <div className="mt-2 grid grid-cols-4 gap-2">
            {ageRanges.map((range) => (
              <Button
                key={range}
                className={`w-full ${selectedSizes[range] ? 'bg-gray-200' : ''}`}
                onClick={() => handleSelectSize(range)}
                style={{ border: '1px solid #000000', backgroundColor: selectedSizes[range] ? '#CCCCCC' : 'inherit' }}
              >
                {range}
              </Button>
            ))}
          </div>
        </div>
        <Button
          className="msSecondaryBgColor w-1/2 rounded-full text-white mt-6"
          onClick={handleNextButtonClick} 
        >
          Next
        </Button>
      </div>
    </>
  );
}

export default Sizes;
