import React, { useEffect, useState } from 'react';
import { Dialog, DialogTitle, DialogContent, TextField, Button } from '@mui/material';
import Autocomplete from '@mui/material/Autocomplete';
import { GET_SUB_SUB_CATEGORY } from '@/graphql/queries/categorysearch';
import { useLazyQuery, useQuery } from '@apollo/client';
import { GET_All_CATEGORIES, GET_CATEGORIES_BY_PARENT_ID, } from '@/graphql/queries/categorypath';
import { MSButton } from '@/components/Shared/button/page';

interface NewPickerDialogProps {
  open: boolean;
  onClose: () => void;
  onSelectedOptions: (options: string, subSubCategory:any) => void;
  onSelect: (option: { category: string}, subSubCategory:{ subcategory: string }) => void;
}
interface Option {
  label: string;
  path: string;
}

interface Category {
  id: number;
  name: string;
  parentName: string;
  parentId: number;
  hasProduct: number;
  platformCommision: number;
  subsubcatrgoryId:number;
}
const Category: React.FC<NewPickerDialogProps> = ({ open, onClose, onSelectedOptions }) => {

  const [isFirstDivVisible, setIsFirstDivVisible] = useState(true);
  const [isSecondDivVisible, setIsSecondDivVisible] = useState(true);
  const [isDivClicked, setIsDivClicked] = useState(false);
  const [isSubSubCategorySelected, setIsSubSubCategorySelected] = useState(false);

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
  const [searchBySubsubcategory, { loading, error, data }] = useLazyQuery(GET_SUB_SUB_CATEGORY);

  useEffect(() => {
    if (data && data.searchBySubsubcategory) {
      const newOptions = data.searchBySubsubcategory.map((item: any) => ({
        label: item.subsubcategoryName,
        path: item.path,
        id: item.subsubcategoryId
      }));
      setOptions(newOptions);

    }
  }, [data]);

  const handleSearch = (inputValue: string) => {
    searchBySubsubcategory({ variables: { subsubcategoryName: inputValue } });
  };

//   let getOnSubSubCategory  = (data:any)=>{
//     console.log('IDIDID',data.id);
    
// }

  //Category Path Start

  const handleSecondDivClick = () => {
    setIsFirstDivVisible(false);
    setIsDivClicked(true);
  };
  const { loading: superCategoriesLoading, data: superCategoriesData } = useQuery(GET_All_CATEGORIES);

  const { loading: categoriesLoading, data: categoriesData, } = useQuery(GET_CATEGORIES_BY_PARENT_ID, {
    variables: { id: superCategory?.id, hasProduct: 1 },
    skip: !superCategory,
  });

  const { loading: subCategoriesLoading, data: subCategoriesData, } = useQuery(GET_CATEGORIES_BY_PARENT_ID, {
    variables: { id: category?.id, hasProduct: 1 },
    skip: !category,
  });

  const { loading: subSubCategoriesLoading, data: subSubCategoriesData, } = useQuery(GET_CATEGORIES_BY_PARENT_ID, {
    variables: { id: subCategory?.id, hasProduct: 1 },
    skip: !subCategory,
  });

  useEffect(() => {
    if (superCategoriesData && superCategoriesData.getMainCategories) {
      setSuperCategoryOptions(superCategoriesData.getMainCategories);
    }
  }, [superCategoriesData]);


  let superCategoryName = superCategory?.parentName;
  // Submit Done
  const handleDone = () => {
    const selectedSubSubCategory = subSubCategory;
    const selectedSuperCategory = superCategory;
    const selectedCategories = [
      selectedSuperCategory?.name, 
      category?.name,
      subCategory?.name,
      subSubCategory?.name,
    ].filter(Boolean);
    // localStorage.setItem('formData', JSON.stringify(selectedCategories));
    onSelectedOptions(selectedCategories.join(' > '), subSubCategory);
    onClose();
  };

  const handleReset = () => {
    setSuperCategory(null);
    setCategory(null);
    setSubCategory(null);
    setSubSubCategory(null);
    setIsSubSubCategorySelected(false);
    setIsFirstDivVisible(true); 
    setIsSecondDivVisible(true);
    setIsDivClicked(false);
  };

  // useEffect(() => {
  //   if (superCategory && !categoriesLoading) {
  //     const hasProduct = superCategory.hasProduct ? 1 : 0;
  //     refetchCategories({ id: superCategory?.parentId || '', hasProduct })
  //       .then(({ data }) => {
  //         setCategoryOptions(data.categoriesByParentId);
  //       });
  //   }
  // }, [superCategory, categoriesLoading, refetchCategories]);

  // useEffect(() => {
  //   if (category && !subCategoriesLoading) {
  //     const hasProduct = category.hasProduct ? 1 : 0;
  //     refetchSubCategories({ id: category?.parentId || '', hasProduct })
  //       .then(({ data }) => {
  //         setSubCategoryOptions(data.categoriesByParentId);
  //       });
  //   }
  // }, [category, subCategoriesLoading, refetchSubCategories]);

  // useEffect(() => {
  //   if (subCategory && !subSubCategoriesLoading) {
  //     const hasProduct = subCategory.hasProduct ? 1 : 0;
  //     refetchSubSubCategories({ id: subCategory?.parentId || '', hasProduct })
  //       .then(({ data }) => {
  //         setSubSubCategoryOptions(data.categoriesByParentId);
  //       });
  //   }
  // }, [subCategory, subSubCategoriesLoading, refetchSubSubCategories]);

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

  // useEffect(() => {
  //   localStorage.setItem('formData', JSON.stringify(formData));
  // }, [formData]);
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

  const handleCategoryChange = (newValue: any) => {
    setCategory(newValue);
    setSubCategory(null);
    setSubSubCategory(null);
  };

  const handleSubCategoryChange = (newValue: any) => {
    setSubCategory(newValue);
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
                    // getOnSubSubCategory(newValue)
                    onSelectedOptions(newValue.path, data);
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
                  className="mb-5"
                  options={superCategoryOptions}
                  value={superCategory}
                  onChange={(event, newValue) => handleSuperCategoryChange(newValue)}
                  getOptionLabel={(option) => option.name}
                  renderInput={(params) => <TextField {...params} label="Super Category" />}
                />
                {superCategory && (
                  <Autocomplete
                    className='mb-5'
                    options={categoriesData?.categoriesByParentId || []}
                    value={category}
                    onChange={(event, newValue) => handleCategoryChange(newValue)}
                    getOptionLabel={(option) => option.name}
                    renderInput={(params) => <TextField {...params} label="Category" />}
                  />
                )}
                {category && (
                  <Autocomplete
                    className='mb-5'
                    options={subCategoriesData?.categoriesByParentId || []}
                    value={subCategory}
                    onChange={(event, newValue) => handleSubCategoryChange(newValue)}
                    getOptionLabel={(option) => option.name}
                    renderInput={(params) => <TextField {...params} label="Sub Category" />}
                  />
                )}
                {subCategory && (
                  <Autocomplete
                    options={subSubCategoriesData?.categoriesByParentId || []}
                    value={subSubCategory}
                    onChange={(event, newValue) => setSubSubCategory(newValue)}
                    getOptionLabel={(option) => option.name}
                    renderInput={(params) => <TextField {...params} label="Sub Sub Category" />}
                  />
                )}

                {subSubCategory && (
                  <div>
                    <MSButton
                      text="Done"
                      color="bgRedMaroon"
                      className="w-full mt-5"
                      onClick={handleDone}
                    />
                    <MSButton
                      text="Reset"
                      color="bgPinkishRed"
                      className="w-full mt-5"
                      onClick={handleReset}
                    />
                  </div>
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
