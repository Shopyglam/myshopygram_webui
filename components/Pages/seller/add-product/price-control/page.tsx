'use client'
import React, { useState, useEffect, ChangeEvent } from "react";
import { TextField, Button } from "@mui/material";

interface SizeFormData {
  MRP: string;
  sellingPrice: string;
  GST: string;
}

const PriceControl: React.FC = () => {
  const [formData, setFormData] = useState({
    selectedSizes: {} as Record<string, SizeFormData>,
    MRP: '',
    sellingPrice: '',
    GST: ''
  });

  const [errors, setErrors] = useState({
    MRP: null,
    sellingPrice: null,
    GST: null,
  });

  useEffect(() => {
    const existingFormData = JSON.parse(localStorage.getItem("formData") || "{}");
    setFormData(existingFormData);
  }, []);

  const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>, size: string) => {
    const { name, value } = e.target as HTMLInputElement;
    if (name === "sellingPrice") {
      console.log("formData.sellingPrice:", value);
    }
    setFormData((prevFormData) => ({
      ...prevFormData,
      selectedSizes: {
        ...prevFormData.selectedSizes,
        [size]: {
          ...prevFormData.selectedSizes[size],
          [name]: value,
        },
      },
      [name]: value,
    }));
    setErrors((prevErrors) => ({
      ...prevErrors,
      [name]: null,
    }));
    localStorage.setItem("formData", JSON.stringify(formData));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log("Form submitted successfully:", formData);
    console.log("Selling Prices:");
    Object.keys(formData.selectedSizes).forEach((size) => {
      console.log(`${size}: ${formData.selectedSizes[size]?.sellingPrice || formData.sellingPrice}`);
    });
  };

  return (
    <div className="my-8">
      <form onSubmit={handleSubmit}>
        {Object.keys(formData.selectedSizes).map((size, index) => (
          <div key={size} className="grid grid-cols-3 gap-4">
            <p>{size}</p>
            <TextField
              required
              label={`MRP`}
              variant="outlined"
              className="w-full mx-2"
              onChange={(e) => handleInputChange(e, size)}
              value={formData.selectedSizes[size]?.MRP || formData.MRP}
              name={`MRP_${index}`} // Use index in the name
            // error={!!errors[`MRP_${index}`]} 
            // helperText={errors[`MRP_${index}`]}
            />
            <TextField
              required
              label={`GST`}
              variant="outlined"
              className="w-full mx-2"
              onChange={(e) => handleInputChange(e, size)}
              value={formData.selectedSizes[size]?.GST || formData.GST}
              name={`GST_${index}`}
            // error={!!errors[`GST_${index}`]} // Use index in the errors object
            // helperText={errors[`GST_${index}`]}
            />

            <TextField
              required
              label={`Selling Price`}
              variant="outlined"
              className="w-full mx-2 mt-4"
              onChange={(e) => handleInputChange(e, size)}
              value={formData.selectedSizes[size]?.sellingPrice || formData.sellingPrice}
              name={`sellingPrice_${index}`} // Use index in the name
            // error={!!errors[`sellingPrice_${index}`]} // Use index in the errors object
            // helperText={errors[`sellingPrice_${index}`]}
            />
          </div>
        ))}
        <Button type="submit" variant="contained" color="primary" className="mt-4">
          Submit
        </Button>
      </form>

    </div>
  );
};

export default PriceControl;
