import React, { useEffect, useState } from 'react';
import { Dialog, DialogTitle, DialogContent, TextField, Button } from '@mui/material';
import Autocomplete from '@mui/material/Autocomplete';

interface NewPickerDialogProps {
  open: boolean;
  onClose: () => void;
  onSelectedOptions: (options: string) => void;
  onSelect: (option: { category: string; subcategory: string }) => void;
}
interface Option {
  category: string;
  subcategory: string;
}

const options: Option[] = [
  { category: 'Sports Shoes', subcategory: 'Women Fashion > Footwear > Sports Shoes & Floaters > Sports Shoes' },
  { category: 'Casual Shoes', subcategory: 'Men Fashion > Footwear > Shoes > Casual Shoes' },
];

const Category: React.FC<NewPickerDialogProps> = ({ open, onClose, onSelectedOptions }) => {
  const [superCategory, setSuperCategory] = useState<string | null>(null);
  const [category, setCategory] = useState<string | null>(null);
  const [subCategory, setSubCategory] = useState<string | null>(null);
  const [subSubCategory, setSubSubCategory] = useState<string | null>(null);
  const [selectedOptions, setSelectedOptions] = useState<string>('');
  const [superCategoryOptions, setSuperCategoryOptions] = useState<string[]>([]);
  const [categoryOptions, setCategoryOptions] = useState<string[]>([]);
  const [subCategoryOptions, setSubCategoryOptions] = useState<string[]>([]);
  const [subSubCategoryOptions, setSubSubCategoryOptions] = useState<string[]>([]);
  const [isFirstDivVisible, setIsFirstDivVisible] = useState(true);
  const [isSecondDivVisible, setIsSecondDivVisible] = useState(true);
  const [isDivClicked, setIsDivClicked] = useState(false);
  const [newCategory, setnewCategory] = React.useState<Option | null>(null);
  const [categories, setcategoriesOptions] = useState<string[]>([]);
  const fetchOptions = async () => {
    setSuperCategoryOptions(['Men Fashion', 'Women Fashion', 'Kids Fashion']);
    setCategoryOptions(['Western Wear', 'Ethnic Wear', 'Casual Wear']);
    setSubCategoryOptions(['Cord Set', 'Denim', 'Tracksuits']);
    setSubSubCategoryOptions(['Jackets', 'T-shirts', 'Shorts']);
    setcategoriesOptions(['Option 1', 'Option 2', 'Option 3', 'Option 4', 'Option 5', 'Option 6'])
  };
  const handlenewCategoryChange = (event: React.ChangeEvent<{}>, newValue: Option | null) => {
    const New = `${newCategory}`;
    setnewCategory(newValue);
    setSelectedOptions(New);
  };
  useEffect(() => {
    fetchOptions();
  }, []);

  const handleSuperCategoryChange = (event: React.ChangeEvent<{}>, newValue: string | null) => {
    setSuperCategory(newValue || '');
  };

  const handleCategoryChange = (event: React.ChangeEvent<{}>, newValue: string | null) => {
    setCategory(newValue || '');
  };

  const handleSubCategoryChange = (event: React.ChangeEvent<{}>, newValue: string | null) => {
    setSubCategory(newValue || '');
  };

  const handleSubSubCategoryChange = (event: React.ChangeEvent<{}>, newValue: string | null) => {
    setSubSubCategory(newValue || '');
  };


  const handleSubmit = () => {
    const combinedOptions = `${superCategory || ''} > ${category || ''} > ${subCategory || ''} > ${subSubCategory || ''}`;
    setSelectedOptions(combinedOptions);
    onSelectedOptions(combinedOptions);
    onClose();
  };
  const handleFirstDivClick = () => {
    setIsSecondDivVisible(false);
    setIsDivClicked(true);
  };

  const handleSecondDivClick = () => {
    setIsFirstDivVisible(false);
    setIsDivClicked(true);
  };
  const isAllOptionsSelected = superCategory && category && subCategory && subSubCategory;

  return (
    <Dialog open={open} onClose={onClose} fullWidth>
      <DialogTitle>Select Categories</DialogTitle>
      <div >
        {isFirstDivVisible && (
          <div onClick={handleFirstDivClick}>
            <DialogContent>
              <Autocomplete
                className='mt-5'
                value={newCategory}
                onChange={handlenewCategoryChange}
                options={options}
                getOptionLabel={(option) => option.subcategory}
                renderInput={(params) => <TextField {...params} label="SuperCategory" />}
                renderOption={(props, option) => (
                  <li {...props}>
                    <div>{option.category}</div>
                    <div style={{ fontSize: 12, color: 'gray' }}>{option.subcategory}</div>
                  </li>
                )}
              />
            </DialogContent>

          </div>
        )}

        {isDivClicked && <style>{'.hide-or-text { display: none; }'}</style>}
        <h2 className={isDivClicked ? 'hide-or-text text-center' : 'text-center'}>OR</h2>
        {isSecondDivVisible && (
          <div onClick={handleSecondDivClick}>
            <DialogContent>
              {superCategory && <p className='mt-5'>SuperCategory: {superCategory}</p>}
              {category && <p className='mt-5'>Category: {category}</p>}
              {subCategory && <p className='mt-5'>SubCategory: {subCategory}</p>}
              {subSubCategory && <p className='mt-5'>SubSubCategory: {subSubCategory}</p>}
              <Autocomplete
                className='mt-5'
                value={superCategory}
                onChange={handleSuperCategoryChange}
                options={superCategoryOptions}
                renderInput={(params) => <TextField {...params} label="SuperCategory" />}
              />
              {superCategory && (
                <Autocomplete
                  className='mt-5'
                  value={category}
                  onChange={handleCategoryChange}
                  options={categoryOptions}
                  renderInput={(params) => <TextField {...params} label="Category" />}
                />
              )}
              {category && (
                <Autocomplete
                  className='mt-5'
                  value={subCategory}
                  onChange={handleSubCategoryChange}
                  options={subCategoryOptions}
                  renderInput={(params) => <TextField {...params} label="SubCategory" />}
                />
              )}
              {subCategory && (
                <Autocomplete
                  className='mt-5'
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

          </div>
        )}
      </div>




    </Dialog>
  );
};

export default Category;