'use client'
import React, { useState, useEffect } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  TextField,
  Button,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
} from "@mui/material";
import { SelectChangeEvent } from "@mui/material";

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
    const priceControlData = existingFormData.pricecontrol || [];
    setSizeData(priceControlData);
  }, []);

  const handleTextFieldChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
    index: number,
    field: keyof SizeData
  ) => {
    const { value } = e.target;
    setSizeData((prevData) => {
      const newData = prevData.map((item, idx) => {
        if (idx === index) {
          return { ...item, [field]: parseFloat(value) };
        }
        return item;
      });
      return newData;
    });
  };

  const handleSelectChange = (
    e: SelectChangeEvent<number>,
    index: number
  ) => {
    const { value } = e.target;
    setSizeData((prevData) => {
      const newData = prevData.map((item, idx) => {
        if (idx === index) {
          return { ...item, GST: typeof value === "number" ? value : parseFloat(value as string) };
        }
        return item;
      });
      return newData;
    });
  };

  const handleSaveButtonClick = () => {
    // Save data to localStorage
    const updatedFormData = { ...JSON.parse(localStorage.getItem("formData") || "{}"), pricecontrol: sizeData };
    localStorage.setItem("formData", JSON.stringify(updatedFormData));
    console.log("Form data saved");
    window.location.href = '/seller/add-product/inventory/';
  };

  return (
    <div>
      <h2 className="text-lg font-semibold mb-5">Price Control</h2>
      <TableContainer component={Paper}>
        <Table aria-label="price-control-table">
          <TableHead>
            <TableRow>
              <TableCell>Size</TableCell>
              <TableCell>MRP</TableCell>
              <TableCell>Selling Price</TableCell>
              <TableCell>GST</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {/* {sizeData.map((sizeItem, index) => ( */}
            {Array.isArray(sizeData) && sizeData.map((sizeItem, index) => (
              <TableRow key={index}>
                <TableCell>{sizeItem.Size}</TableCell>
                <TableCell>
                  <TextField
                    type="number"
                    value={sizeItem.MRP}
                    onChange={(e) => handleTextFieldChange(e, index, "MRP")}
                  />
                </TableCell>
                <TableCell>
                  <TextField
                    type="number"
                    value={sizeItem.sellingPrice}
                    onChange={(e) => handleTextFieldChange(e, index, "sellingPrice")}
                  />
                </TableCell>
                <TableCell>
                  <FormControl fullWidth>
                    <Select value={sizeItem.GST} onChange={(e) => handleSelectChange(e, index)}>
                      <MenuItem disabled value="">
                        <p>Select GST</p>
                      </MenuItem>
                      <MenuItem value={5}>5</MenuItem>
                      <MenuItem value={12}>12</MenuItem>
                      <MenuItem value={18}>18</MenuItem>
                      <MenuItem value={28}>28</MenuItem>
                    </Select>
                  </FormControl>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
      <Button variant="contained" className="msSecondaryBgColor mt-5" onClick={handleSaveButtonClick}>
        Save
      </Button>
    </div>
  );
};

export default PriceControl;
