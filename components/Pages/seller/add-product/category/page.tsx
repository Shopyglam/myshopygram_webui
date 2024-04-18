import React, { useEffect, useState } from 'react';
import { Dialog, DialogTitle, DialogContent, TextField, Button } from '@mui/material';
import Autocomplete from '@mui/material/Autocomplete';
import { GET_SUBSUBCATEGORY } from '@/graphql/queries/categorysearch';
import { useLazyQuery, useQuery } from '@apollo/client';
import { GET_CATEGORIES, GET_CATEGORIES_BY_PARENT_ID } from '@/graphql/queries/categorypath';

interface NewPickerDialogProps {
  open: boolean;
  onClose: () => void;
  onSelectedOptions: (options: string) => void;
  onSelect: (option: { category: string; subcategory: string }) => void;
}
interface Option {
  label: string;
  path: string;
}

interface Category {
  parentName: string;
  parentId: string;
}

interface Subcategory {
  id: string;
  name: string;
  description: string;
}
const Category: React.FC<NewPickerDialogProps> = ({ open, onClose, onSelectedOptions }) => {

  const [isFirstDivVisible, setIsFirstDivVisible] = useState(true);
  const [isSecondDivVisible, setIsSecondDivVisible] = useState(true);
  const [isDivClicked, setIsDivClicked] = useState(false);
  const [newCategory, setNewCategory] = useState<Option | null>(null);

  const handleNewCategoryChange = (event: React.ChangeEvent<{}>, newValue: Option | null) => {
    setNewCategory(newValue);
  };

  const handleFirstDivClick = () => {
    setIsSecondDivVisible(false);
    setIsDivClicked(true);
  };

  const handleSecondDivClick = () => {
    setIsFirstDivVisible(false);
    setIsDivClicked(true);
  };

  const [value, setValue] = useState<Option | null>(null);
  const [inputValue, setInputValue] = useState('');
  const [options, setOptions] = useState<Option[]>([]);
  const [searchBySubsubcategory, { loading, error, data }] = useLazyQuery(GET_SUBSUBCATEGORY);

  useEffect(() => {
    if (data && data.searchBySubsubcategory) {
      const newOptions = data.searchBySubsubcategory.map((item: any) => ({
        label: item.subsubcategoryName,
        path: item.path,
      }));
      setOptions(newOptions);
    }
  }, [data]);

  const handleSearch = (inputValue: string) => {
    searchBySubsubcategory({ variables: { subsubcategoryName: inputValue } });
  };

  const [selectedParentId, setSelectedParentId] = useState<string | null>(null);

  // Fetching categories
  const { data: categoriesData, loading: categoriesLoading, error: categoriesError } = useQuery<{ categories: Category[] }>(GET_CATEGORIES);

  // Fetching categories by parent ID
  const { data: categoriesByParentIdData, loading: categoriesByParentIdLoading, error: categoriesByParentIdError } = useQuery<{ categoriesByParentId: Subcategory[] }>(GET_CATEGORIES_BY_PARENT_ID, {
    variables: { parentId: selectedParentId || "" },
    skip: !selectedParentId,
  });

  // Function to handle parent category selection
  const handleParentCategoryChange = (event: React.SyntheticEvent<Element, Event>, value: Category | null) => {
    if (value) {
      setSelectedParentId(value.parentId);
    } else {
      setSelectedParentId(null);
    }
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth>
      <DialogTitle>Select Categories</DialogTitle>
      <div>
        {isFirstDivVisible && (
          <div onClick={handleFirstDivClick}>
            <DialogContent>
              <Autocomplete
                value={value}
                onChange={(event: React.ChangeEvent<{}>, newValue: Option | null) => {
                  setValue(newValue);
                  if (newValue) {
                    onSelectedOptions(newValue.path);
                    onClose();
                  }
                }}
                inputValue={inputValue}
                onInputChange={(event, newInputValue) => {
                  setInputValue(newInputValue);
                  handleSearch(newInputValue);
                }}
                options={options}
                getOptionLabel={(option) => option.label}
                renderInput={(params) => <TextField {...params} label="Search" variant="outlined" />}
                loading={loading}
                renderOption={(props, option) => (
                  <span {...props} className='block mt-5 px-3'>
                    <p>{option.label}</p>
                    <p><small>{option.path}</small></p>
                  </span>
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
              <Autocomplete
                id="parent-category-autocomplete"
                options={categoriesData?.categories || []}
                getOptionLabel={(option) => option.parentName}
                onChange={handleParentCategoryChange}
                loading={categoriesLoading}
                renderInput={(params) => <TextField {...params} label="Parent" variant="outlined" />}
              />
              {selectedParentId && (
                <Autocomplete
                  id="subcategory-autocomplete"
                  className='mt-5'
                  options={categoriesByParentIdData?.categoriesByParentId || []}
                  getOptionLabel={(option) => option.name}
                  onChange={(event, newValue) => {
                    if (newValue) {
                      onSelectedOptions( newValue.name);
                      onClose();
                    }
                  }}
                  
                  loading={categoriesByParentIdLoading}
                  renderInput={(params) => <TextField {...params} label="Subcategory" variant="outlined" />}
                />
              )}
            </DialogContent>
          </div>
        )}
      </div>
    </Dialog>
  );
};

export default Category;
