'use client'
import { TextField, Button, Select, MenuItem, SelectChangeEvent } from "@mui/material";
import { useState, useEffect } from "react";

interface SizeData {
  Size: string;
  sellingPrice: number;
  MRP: number;
  GST: number;
}

const PriceControl: React.FC = () => {
  const [sizeData, setSizeData] = useState<SizeData[]>([]);

  useEffect(() => {
    const existingFormData = JSON.parse(localStorage.getItem("formData") || "{}");
    setSizeData(existingFormData.pricecontrol || []);
  }, []);

  const handleTextFieldChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>, index: number, field: keyof SizeData) => {
    const { value } = e.target;
    setSizeData(prevData => {
      const newData = prevData.map((item, idx) => {
        if (idx === index) {
          return { ...item, [field]: parseFloat(value) };
        }
        return item;
      });
      return newData;
    });
  };

  const handleSelectChange = (e: SelectChangeEvent<number>, index: number) => {
    const { value } = e.target;
    setSizeData(prevData => {
      const newData = prevData.map((item, idx) => {
        if (idx === index) {
          return { ...item, GST: typeof value === 'number' ? value : parseFloat(value as string) };
        }
        return item;
      });
      return newData as SizeData[];
    });
  };


  const handleSaveButtonClick = () => {
    const updatedFormData = { ...JSON.parse(localStorage.getItem("formData") || "{}"), pricecontrol: sizeData };
    localStorage.setItem('formData', JSON.stringify(updatedFormData));
    console.log('Form data saved');
    // window.location.href = '/next-page-route';
  };

  return (
    <>
      <div>
        <h2 className="text-lg font-semibold">Price Control</h2>
        <div className="mt-6">
          {sizeData.map((sizeItem, index) => (
            <div key={index} className="mt-4">
              <h3 className="font-medium">{sizeItem.Size}</h3>
              <TextField
                label="MRP"
                type="number"
                value={sizeItem.MRP}
                onChange={(e) => handleTextFieldChange(e, index, "MRP")}
                fullWidth
              />
              <TextField
                label="Selling Price"
                type="number"
                value={sizeItem.sellingPrice}
                onChange={(e) => handleTextFieldChange(e, index, "sellingPrice")}
                fullWidth
              />
              <Select
                label="GST"
                value={sizeItem.GST}
                onChange={(e) => handleSelectChange(e, index)}
                fullWidth
              > <MenuItem disabled value="">
                  <p>Select GST</p>
                </MenuItem>
                <MenuItem value={5}>5</MenuItem>
                <MenuItem value={12}>12</MenuItem>
                <MenuItem value={18}>18</MenuItem>
                <MenuItem value={28}>28</MenuItem>
              </Select>
            </div>
          ))}
        </div>
        <Button
          className="msSecondaryBgColor w-full rounded-md text-white mt-6"
          onClick={handleSaveButtonClick}
        >
          Save
        </Button>
        <div className="mt-3 text-center">
        </div>
      </div>
    </>
  );
};

export default PriceControl;
