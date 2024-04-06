"use client"
// pages/index.tsx
import React, { useEffect, useState } from 'react';
import { Dialog, DialogTitle, DialogContent, TextField, Button, Typography } from '@mui/material';
import Autocomplete from '@mui/material/Autocomplete';

const IndexPage: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [superCategory, setSuperCategory] = useState<string | null>(null);
  const [category, setCategory] = useState<string | null>(null);
  const [subCategory, setSubCategory] = useState<string | null>(null);
  const [subSubCategory, setSubSubCategory] = useState<string | null>(null);
  const [selectedOptions, setSelectedOptions] = useState<string>('');

  // Define dynamic options
  const [superCategoryOptions, setSuperCategoryOptions] = useState<string[]>([]);
  const [categoryOptions, setCategoryOptions] = useState<string[]>([]);
  const [subCategoryOptions, setSubCategoryOptions] = useState<string[]>([]);
  const [subSubCategoryOptions, setSubSubCategoryOptions] = useState<string[]>([]);

  // Function to fetch dynamic options
  const fetchOptions = async () => {
    // Fetch options from API or any other source
    // For demonstration, setting some dummy options
    setSuperCategoryOptions(['Men Fashion', 'Women Fashion', 'Kids Fashion']);
    setCategoryOptions(['Western Wear', 'Ethnic Wear', 'Casual Wear']);
    setSubCategoryOptions(['Cord Set', 'Denim', 'Tracksuits']);
    setSubSubCategoryOptions(['Jackets', 'T-shirts', 'Shorts']);
  };

  // Fetch options when component mounts
  useEffect(() => {
    fetchOptions();
  }, []);

  const handleClose = () => {
    setOpen(false);
  };

  const handleOpen = () => {
    setOpen(true);
  };

  const handleSuperCategoryChange = (event: React.ChangeEvent<{}>, newValue: string | null) => {
    setSuperCategory(newValue);
    if (!newValue) {
      setCategory(null);
      setSubCategory(null);
      setSubSubCategory(null);
    }
  };

  const handleCategoryChange = (event: React.ChangeEvent<{}>, newValue: string | null) => {
    setCategory(newValue);
    if (!newValue) {
      setSubCategory(null);
      setSubSubCategory(null);
    }
  };

  const handleSubCategoryChange = (event: React.ChangeEvent<{}>, newValue: string | null) => {
    setSubCategory(newValue);
    if (!newValue) {
      setSubSubCategory(null);
    }
  };

  const handleSubSubCategoryChange = (event: React.ChangeEvent<{}>, newValue: string | null) => {
    setSubSubCategory(newValue);
  };

  const handleSubmit = () => {
    console.log('Submitted Data:');
    console.log('SuperCategory:', superCategory);
    console.log('Category:', category);
    console.log('SubCategory:', subCategory);
    console.log('SubSubCategory:', subSubCategory);
    
    // Combine selected options into a single string
    const combinedOptions = `${superCategory || ''} > ${category || ''} > ${subCategory || ''} > ${subSubCategory || ''}`;
    setSelectedOptions(combinedOptions);
    
    handleClose(); // Close dialog box after submitting
  };

  const isAllOptionsSelected = superCategory && category && subCategory && subSubCategory;

  return (
    <div>
      {!isAllOptionsSelected && (
        <Button variant="outlined" onClick={handleOpen}>
          Open Dialog
        </Button>
      )}
      <Dialog open={open} onClose={handleClose}>
        <DialogTitle>Select Categories</DialogTitle>
        <DialogContent>
          <Autocomplete
            value={superCategory}
            onChange={handleSuperCategoryChange}
            options={superCategoryOptions}
            renderInput={(params) => <TextField {...params} label="SuperCategory" />}
          />
          {superCategory && (
            <Autocomplete
              value={category}
              onChange={handleCategoryChange}
              options={categoryOptions}
              renderInput={(params) => <TextField {...params} label="Category" />}
            />
          )}
          {category && (
            <Autocomplete
              value={subCategory}
              onChange={handleSubCategoryChange}
              options={subCategoryOptions}
              renderInput={(params) => <TextField {...params} label="SubCategory" />}
            />
          )}
          {subCategory && (
            <Autocomplete
              value={subSubCategory}
              onChange={handleSubSubCategoryChange}
              options={subSubCategoryOptions}
              renderInput={(params) => <TextField {...params} label="SubSubCategory" />}
            />
          )}
          {isAllOptionsSelected && (
            <Button variant="contained" onClick={handleSubmit}>
              Submit
            </Button>
          )}
        </DialogContent>
      </Dialog>
      {selectedOptions && (
        <TextField
          value={selectedOptions}
          variant="outlined"
          fullWidth
          disabled
          multiline
          rows={3}
          InputProps={{
            readOnly: true,
          }}
        />
      )}
    </div>
  );
};

export default IndexPage;
