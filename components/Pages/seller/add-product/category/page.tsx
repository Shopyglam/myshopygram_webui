import React, { useEffect, useState } from 'react';
import { Dialog, DialogTitle, DialogContent, TextField, Button } from '@mui/material';
import Autocomplete from '@mui/material/Autocomplete';
import { GET_SUBSUBCATEGORY } from '@/graphql/queries/categorysearch';
import { useLazyQuery, useQuery } from '@apollo/client';
import { GET_CATEGORIES, GET_CATEGORIES_BY_PARENT_ID, } from '@/graphql/queries/categorypath';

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
  id: string;
  name: string;
  parentName: string;
  parentId: string;
  hasProduct: boolean;
  platformCommision: number
}
const Category: React.FC<NewPickerDialogProps> = ({ open, onClose, onSelectedOptions }) => {

  const [isFirstDivVisible, setIsFirstDivVisible] = useState(true);
  const [isSecondDivVisible, setIsSecondDivVisible] = useState(true);
  const [isDivClicked, setIsDivClicked] = useState(false);

  const [superCategory, setSuperCategory] = useState<Category | null>(null);
  const [category, setCategory] = useState<Category | null>(null);
  const [subCategory, setSubCategory] = useState<Category | null>(null);
  const [subSubCategory, setSubSubCategory] = useState<Category | null>(null);
  const [superCategoryOptions, setSuperCategoryOptions] = useState<Category[]>([]);
  const [categoryOptions, setCategoryOptions] = useState<Category[]>([]);
  const [subCategoryOptions, setSubCategoryOptions] = useState<Category[]>([]);
  const [subSubCategoryOptions, setSubSubCategoryOptions] = useState<Category[]>([]);

  // Search Category Start

  const handleFirstDivClick = () => {
    setIsSecondDivVisible(false);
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


  //Category Path Start


  const handleSecondDivClick = () => {
    setIsFirstDivVisible(false);
    setIsDivClicked(true);
  };
  const { loading: superCategoriesLoading, data: superCategoriesData } = useQuery(GET_CATEGORIES);

  const { loading: categoriesLoading, data: categoriesData, refetch: refetchCategories } = useQuery(GET_CATEGORIES_BY_PARENT_ID, {
    variables: { parentId: superCategory?.parentId || '' },
    skip: true,
  });

  const { loading: subCategoriesLoading, data: subCategoriesData, refetch: refetchSubCategories } = useQuery(GET_CATEGORIES_BY_PARENT_ID, {
    variables: { parentId: category?.parentId || '' },
    skip: true,
  });

  const { loading: subSubCategoriesLoading, data: subSubCategoriesData, refetch: refetchSubSubCategories } = useQuery(GET_CATEGORIES_BY_PARENT_ID, {
    variables: { parentId: subCategory?.parentId || '' },
    skip: true,
  });

  useEffect(() => {
    if (!superCategoriesLoading && superCategoriesData) {
      setSuperCategoryOptions(superCategoriesData.categories);
    }
  }, [superCategoriesLoading, superCategoriesData]);

  useEffect(() => {
    if (superCategory && !categoriesLoading) {
      const hasProduct = superCategory.hasProduct ? 1 : 0;
      refetchCategories({ parentId: superCategory?.parentId || '', hasProduct })
        .then(({ data }) => {
          setCategoryOptions(data.categoriesByParentId);
        });
    }
  }, [superCategory, categoriesLoading, refetchCategories]);
  console.log("Platform Commission", superCategory)

  useEffect(() => {
    if (category && !subCategoriesLoading) {
      const hasProduct = category.hasProduct ? 1 : 0;
      refetchSubCategories({ parentId: category?.parentId || '', hasProduct })
        .then(({ data }) => {
          setSubCategoryOptions(data.categoriesByParentId);
        });
    }
  }, [category, subCategoriesLoading, refetchSubCategories]);

  useEffect(() => {
    if (subCategory && !subSubCategoriesLoading) {
      const hasProduct = subCategory.hasProduct ? 1 : 0;
      refetchSubSubCategories({ parentId: subCategory?.parentId || '', hasProduct })
        .then(({ data }) => {
          setSubSubCategoryOptions(data.categoriesByParentId);
        });
    }
  }, [subCategory, subSubCategoriesLoading, refetchSubSubCategories]);

  const [formData, setFormData] = useState<{
    superCategory: Category | null;
  }>({
    superCategory: null,
  });

  useEffect(() => {
    const savedFormData = localStorage.getItem('formData');
    if (savedFormData) {
      setFormData(JSON.parse(savedFormData));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('formData', JSON.stringify(formData));
  }, [formData]);
  const handleSuperCategoryChange = (newValue: Category | null) => {
    setFormData((prevFormData) => ({
      ...prevFormData,
      superCategory: newValue,
    }));
    setSuperCategory(newValue);
    setCategory(null);
    setSubCategory(null);
    setSubSubCategory(null);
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
              <div>
                <Autocomplete
                  className="mt-5"
                  options={superCategoryOptions}
                  value={superCategory}
                  onChange={(event, newValue) => handleSuperCategoryChange(newValue)}
                  getOptionLabel={(option) => option.parentName}
                  renderInput={(params) => <TextField {...params} label="Super Category" />}
                />
                {superCategory && (
                  <Autocomplete
                    className='mt-5'
                    options={categoryOptions}
                    value={category}
                    onChange={(event, newValue) => {
                      setCategory(newValue);
                      setSubCategory(null);
                      setSubSubCategory(null);
                    }}
                    getOptionLabel={(option) => option.name}
                    renderInput={(params) => <TextField {...params} label="Category" />}
                  />
                )}

                {category && (
                  <Autocomplete
                    className='mt-5'
                    options={subCategoryOptions}
                    value={subCategory}
                    onChange={(event, newValue) => {
                      setSubCategory(newValue);
                      setSubSubCategory(null);
                    }}
                    getOptionLabel={(option) => option.name}
                    renderInput={(params) => <TextField {...params} label="Sub Category" />}
                  />
                )}

                {subCategory && (
                  <Autocomplete
                    className='mt-5'
                    options={subSubCategoryOptions}
                    value={subSubCategory}
                    onChange={(event, newValue) => {
                      setSubSubCategory(newValue);
                    }}
                    getOptionLabel={(option) => option.name}
                    renderInput={(params) => <TextField {...params} label="Sub Sub Category" />}
                  />
                )}
              </div>
            </DialogContent>
          </div>
        )}
      </div>
    </Dialog>
  );
};

export default Category;
