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
    { size: '1Y - 2Y' },
    { size: '2Y - 3Y' },
    { size: '3Y - 4Y' },
    { size: '4Y - 5Y' },
    { size: '5Y - 6Y' },
    { size: '6Y - 7Y' },
    { size: '7Y - 8Y' },
    { size: '8Y - 9Y' },
    { size: '9Y - 10Y' },
    { size: '10Y - 11Y' },
    { size: '11Y - 12Y' },
    { size: '12Y - 13Y' },
    { size: '13Y - 14Y' },
    { size: '14Y - 15Y' },
    { size: '15Y - 16Y' },
    { size: '16Y - 17Y' },
    { size: '18Y - 18Y' },
    { size: '18Y & Above' },
  ];

  return (
    <>
      <div>
        <h2 className="text-lg font-semibold">Select Size</h2>
        <div className="mt-6">
          <h3 className="font-medium">Age - Years</h3>
          <div className="mt-2 grid grid-cols-4 gap-2">
            {ageRanges.map(({ size }) => (
              <Button
                key={size}
                className={`w-full ${selectedSizes[size] ? 'bg-gray-200' : ''}`}
                onClick={() => handleSelectSize(size)}
                style={{ border: '1px solid #000000', backgroundColor: selectedSizes[size] ? '#CCCCCC' : 'inherit' }}
              >
                {size}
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







const ageRanges = [
  { size: '1Y - 2Y' },
  { size: '2Y - 3Y' },
  { size: '3Y - 4Y' },
  { size: '4Y - 5Y' },
  { size: '5Y - 6Y' },
  { size: '6Y - 7Y' },
  { size: '7Y - 8Y' },
  { size: '8Y - 9Y' },
  { size: '9Y - 10Y' },
  { size: '10Y - 11Y' },
  { size: '11Y - 12Y' },
  { size: '12Y - 13Y' },
  { size: '13Y - 14Y' },
  { size: '14Y - 15Y' },
  { size: '15Y - 16Y' },
  { size: '16Y - 17Y' },
  { size: '18Y - 18Y' },
  { size: '18Y & Above' },
];