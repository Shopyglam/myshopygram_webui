'use client'
import { useEffect, useState } from 'react';
import { TextField, Button } from '@mui/material';

interface SizeData {
  MRP: string;
  sellingPrice: string;
  GST: string;
}
interface GSTData {
  [key: string]: string | SizeData;
}
interface PriceData {
  [key: string]: string | SizeData;
}
interface MRPData {
  [key: string]: string | SizeData;
}
interface FormData {
  [key: string]: SizeData;
}

const ProductDetails: React.FC = () => {
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [formData, setFormData] = useState<FormData>({});

  useEffect(() => {
    // Retrieve data from localStorage
    const storedFormData = JSON.parse(localStorage.getItem('formData') || '{}');
    setSelectedSizes(Object.keys(storedFormData.selectedSizes || {}));
    setFormData(storedFormData);
  }, []);

  useEffect(() => {
    // Save data to localStorage whenever formData changes
    localStorage.setItem('formData', JSON.stringify(formData));
  }, [formData]);
  const handleSave = () => {
    const formDataToStore: {
      [key: string]: {
        GST: string;
        MRP: string;
        Price: string;
      };
    } = {};
  
    selectedSizes.forEach((size) => {
      formDataToStore[size] = {
        GST: formData[size]?.GST || ''|| formData.GST,
        MRP: formData[size]?.MRP || ''||formData.MRP,
        Price: formData[size]?.sellingPrice || ''||formData.sellingPrice,
      };
    });
  
    localStorage.setItem('formData', JSON.stringify(formDataToStore));
  
    // Log form data for each selected size
    selectedSizes.forEach((size) => {
      const gstValue = formDataToStore[size]?.GST;
      const mrpValue = formDataToStore[size]?.MRP;
      const sellingPriceValue = formDataToStore[size]?.Price;
      console.log(`Form Data for ${size}:`, {
        GST: gstValue,
        MRP: mrpValue,
        Price: sellingPriceValue
      });
    });
  };
  

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    const [key, size] = name.split('_');
    setFormData((prevFormData) => ({
      ...prevFormData,
      [size]: {
        ...prevFormData[size],
        [key]: value,
      },
    }));
  };

  return (
    <div className="container mx-auto p-8">
      <h1 className="text-2xl font-semibold mb-4">Product Details</h1>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <h2 className="font-semibold mb-2">Selected Sizes</h2>
          <ul>
            {selectedSizes.map((size, index) => (
              <li key={index}>{size}</li>
            ))}
          </ul>
        </div>

        {/* Display MRP, Selling Price, and GST for each selected size */}
        <div>
          <h2 className="font-semibold mb-2">Product Pricing</h2>
          {selectedSizes.map((size, index) => (
            <div key={index}>
              <TextField
                label={`MRP (${size})`}
                variant="outlined"
                className="w-full mb-2"
                value={formData[size]?.MRP || '' || formData.MRP}
                name={`MRP_${size}`}
                onChange={handleChange}
              />
              <TextField
                label={`Selling Price (${size})`}
                variant="outlined"
                className="w-full mb-2"
                value={formData[size]?.sellingPrice || ''||formData.sellingPrice}
                name={`sellingPrice_${size}`}
                onChange={handleChange}
              />
              <TextField
                label={`GST (${size})`}
                variant="outlined"
                className="w-full mb-2"
                value={formData[size]?.GST || ''||formData.GST}
                name={`GST_${size}`}
                onChange={handleChange}
              />
            </div>
          ))}
          <Button variant="outlined" onClick={handleSave} className="mr-2">
            Save
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
