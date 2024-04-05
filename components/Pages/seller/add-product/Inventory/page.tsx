'use client'
import { useEffect, useState } from "react";
import { Button } from "@mui/material";

interface SelectedSizeData {
  count: number;
  Size: string;
}

interface SelectedSizes {
  [key: string]: SelectedSizeData;
}

const Inventorys: React.FC = () => {
  const [sizeData, setSelectedSizes] = useState<SelectedSizes>({});

  useEffect(() => {
    const existingFormData = JSON.parse(localStorage.getItem("formData") || "{}");
    setSelectedSizes(existingFormData.pricecontrol || {});
  }, []);

  const updateLocalStorage = (updatedSelectedSizes: SelectedSizes) => {
    setSelectedSizes(updatedSelectedSizes);
    const updatedFormData = { ...JSON.parse(localStorage.getItem("formData") || "{}"), pricecontrol: updatedSelectedSizes };
    localStorage.setItem('formData', JSON.stringify(updatedFormData));
  };

  const handleIncrement = (size: string) => {
    const updatedSelectedSizes = {
      ...sizeData,
      [size]: {
        ...sizeData[size],
        count: (sizeData[size]?.count || 0) + 1
      }
    };
    updateLocalStorage(updatedSelectedSizes);
  };

  const handleDecrement = (size: string) => {
    const updatedSelectedSizes = {
      ...sizeData,
      [size]: {
        ...sizeData[size],
        count: Math.max((sizeData[size]?.count || 0) - 1, 0)
      }
    };
    updateLocalStorage(updatedSelectedSizes);
  };

  return (
    <div>
      <div className="max-w-lg mx-auto my-8 p-6 bg-white rounded-lg shadow-md">
        <div className="mb-4 font-semibold">Color - Blue</div>
        <div className="space-y-4">
          {Object.entries(sizeData).map(([size, data ]) => (
            <div key={size} className="flex justify-between items-center">
              <div className="text-sm">{data.Size}</div>
              <div className="flex space-x-2">
                <Button className="bg-gray-200 text-black" onClick={() => handleDecrement(size)}>-</Button>
                <div className="px-4 py-2 text-sm border">{data.count !== undefined ? data.count : 0}</div>
                <Button className="bg-gray-200 text-black" onClick={() => handleIncrement(size)}>+</Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Inventorys;
