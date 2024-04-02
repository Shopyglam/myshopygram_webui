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

  const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>, size: string, index: number) => {
    const { name, value } = e.target as HTMLInputElement;
    setFormData((prevFormData) => ({
      ...prevFormData,
      selectedSizes: {
        ...prevFormData.selectedSizes,
        [size]: {
          ...prevFormData.selectedSizes[size],
          [name]: value,
        },
      },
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
              onChange={(e) => handleInputChange(e, size, index)}
              value={formData.selectedSizes[size]?.MRP || formData.MRP}
              name="MRP"
              error={!!errors.MRP}
              helperText={errors.MRP}
            />
            <TextField
              required
              label={`GST`}
              variant="outlined"
              className="w-full mx-2"
              onChange={(e) => handleInputChange(e, size, index)}
              value={formData.selectedSizes[size]?.GST || formData.GST}
              name="GST"
              error={!!errors.GST}
              helperText={errors.GST}
            />

            <TextField
              required
              label={`Selling Price`}
              variant="outlined"
              className="w-full mx-2 mt-4"
              onChange={(e) => handleInputChange(e, size, index)}
              value={formData.selectedSizes[size]?.sellingPrice || formData.sellingPrice}
              name="sellingPrice"
              error={!!errors.sellingPrice}
              helperText={errors.sellingPrice}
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
