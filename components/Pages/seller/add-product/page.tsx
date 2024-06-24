"use client";
import React, { useState, useEffect } from 'react';
import { useQuery } from '@apollo/client';
import { FormControl, MenuItem, Select, Box, TextField, InputLabel, Button } from "@mui/material";
import { SelectChangeEvent } from "@mui/material/Select";
import Autocomplete from "@mui/material/Autocomplete";
import Chip from '@mui/material/Chip';
import { validateRequiredField, validateOnlyNumbers } from "@/helpers/formValidation";
import { MSButton } from "@/components/Shared/button/page";
import ProductMenu from "./product-menu/page";
import Color from "./color/page";
import { Get_Product_Weight } from '@/graphql/queries/weight';
import Category from './category/page';
import client from '@/appolloClient';
import Textareas from '@/components/Shared/textarea/page';

interface WeightOption {
  id: string;
  name: string;
  unit: string;
  value: number;
  status: string;
}

interface WeightData {
  weights: WeightOption[];
}

interface ChipData {
  [key: number]: string;
}

const AddProduct: React.FC = () => {
  const [categoryModal, setCategoryModal] = useState(false);
  const [formData, setFormData] = useState({
    brandName: "",
    styleNo: "",
    categoryPath: "",
    category: "",
    description: "",
    productWeight: "",
    hsnCode: "",
    tags: [] as string[],
    new: "",
    // colors: [] as string[]
  });

  const [errors, setErrors] = useState({
    brandName: "",
    styleNo: "",
    category: "",
    categoryPath: "",
    description: "",
    productWeight: "",
    hsnCode: "",
    new: "",
    // colors: ""
  });

  const validateDescription = (value: string) => {
    return value.trim() ? "" : "Description is required";
  };

  //  Weight API
  const { loading, error, data } = useQuery<WeightData>(Get_Product_Weight, { client: client });
  console.log(data);

  const [weightOptions, setWeightOptions] = useState<WeightOption[]>([]);
  const [newModal, setNewModal] = useState<boolean>(false);
  const [selectedOptions, setSelectedOptions] = useState<string>('');
  const [selectedCategory, setSelectedOption] = useState<string>('');
  const [tagInputValue, setTagInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [reasonTouched, setReasonTouched] = useState(false);
  const [isFormValid, setIsFormValid] = useState(false);
  const [variantImages, setVariantImages] = useState<string[]>([]);


  useEffect(() => {
    if (data && data.weights) {
      setWeightOptions(data.weights);
    }
  }, [data]);

  useEffect(() => {
    const storedFormData = localStorage.getItem('formData');
    if (storedFormData) {
      const parsedFormData = JSON.parse(storedFormData);
      setSelectedOptions(parsedFormData.categoryPath);
      setFormData(prevState => ({ ...prevState, categoryPath: parsedFormData.categoryPath }));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("formData", JSON.stringify(formData));
  }, [formData]);

  useEffect(() => {
    const checkFormValidity = () => {
      const formValid = (
        !validateRequiredField(formData.brandName) &&
        !validateOnlyNumbers(formData.styleNo) &&
        !validateRequiredField(formData.category) &&
        !validateRequiredField(formData.categoryPath) &&
        !validateDescription(formData.description) &&
        !validateRequiredField(formData.productWeight) &&
        !validateOnlyNumbers(formData.hsnCode) &&
        Object.keys(formData.tags).length > 0
        // &&
        // formData.colors.length > 0
      );
      setIsFormValid(formValid);
    };

    checkFormValidity();
  }, [formData]);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prevFormData) => ({
      ...prevFormData,
      [name]: value,
    }));
    const validationFn = name === "styleNo" || name === "hsnCode" ? validateOnlyNumbers : validateRequiredField;
    setErrors((prevErrors) => ({
      ...prevErrors,
      [name]: name === "description" ? validateDescription(value) : validationFn(value),
    }));
  };

  const handleSelectChange = (event: SelectChangeEvent<string>) => {
    const value = event.target.value;
    setFormData((prevFormData) => ({
      ...prevFormData,
      productWeight: value,
    }));
    setErrors((prevErrors) => ({
      ...prevErrors,
      productWeight: validateRequiredField(value),
    }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const newErrors = {
      brandName: validateRequiredField(formData.brandName),
      styleNo: validateOnlyNumbers(formData.styleNo),
      category: validateRequiredField(formData.category),
      categoryPath: validateRequiredField(formData.categoryPath),
      description: validateDescription(formData.description),
      productWeight: validateRequiredField(formData.productWeight),
      hsnCode: validateOnlyNumbers(formData.hsnCode),
      new: validateRequiredField(formData.new),
      // colors: validateRequiredField(formData.colors.length ? "valid" : "")
    };
    setErrors(newErrors);
    if (Object.values(newErrors).every(error => !error)) {
      // Form submission logic here
    }
  };

  const handleInputKeyDownChips = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      const chipValue = (event.target as HTMLInputElement).value.trim();
      if (chipValue !== '') {
        const index = Object.keys(formData.tags).length;
        setFormData((prevFormData) => ({
          ...prevFormData,
          tags: {
            ...prevFormData.tags,
            [index]: chipValue,
          }
        }));
        (event.target as HTMLInputElement).value = '';
      }
    }
  };

  const handlenewOnClick = () => {
    setNewModal(true);
  };

  const closeModal = () => {
    setNewModal(false);
  };

  const handleOpenModal = () => {
    setNewModal(true);
  };

  const handleCloseModal = () => {
    setNewModal(false);
  };

  const handleSelectedOptions = (options: string, subSubCategory: any) => {
    setSelectedOptions(options);
    setSelectedOption(subSubCategory);
    setFormData((prevFormData) => ({
      ...prevFormData,
      categoryPath: options,
      category: subSubCategory
    }));
    console.log('options===>', options);
    console.log('ADD PAGE===>', subSubCategory);

  };
  const handleButtonClick = () => {
    window.location.href = "/seller/add-product/size/";
  };

  //  Tag 
  const handleTagInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const inputValue = e.target.value.trim();
    setIsTyping(inputValue !== "");
    setTagInputValue(inputValue);
  };

  const handleAddTag = () => {
    if (tagInputValue.trim() !== "") {
      const newTag = tagInputValue.trim();
      const newIndex = Object.keys(formData.tags).length;
      setFormData((prevFormData) => ({
        ...prevFormData,
        tags: {
          ...prevFormData.tags,
          [newIndex]: newTag,
        },
      }));
      setTagInputValue("");
      setIsTyping(false);
    }
  };

  const handleDeleteChip = (indexToDelete: number) => () => {
    setFormData((prevFormData) => {
      const updatedChips = { ...prevFormData.tags };
      delete updatedChips[indexToDelete];
      return {
        ...prevFormData,
        tags: updatedChips,
      };
    });
  };

  const handleInputChanges = (key: string, value: any, limit?: number) => {
    setReasonTouched(true);
    setFormData((prevData) => ({ ...prevData, [key]: value }));
    let errorMessage = "";

    if (key === "description") {
      errorMessage = validateRequiredField(value);
    }
    setErrors((prevErrors) => ({ ...prevErrors, [key]: errorMessage }));
  };


  useEffect(() => {
    const storedVariantImages = localStorage.getItem('variantImages');
    if (storedVariantImages) {
      setVariantImages(JSON.parse(storedVariantImages));
    }
  }, []);

  return (
    <div className="flex mt-5">
      <div
        className="w-1/3 mr-4"
        style={{ boxShadow: "0px 4px 15px 0px #00000040", height: "260px" }}
      >
        <ProductMenu />
      </div>

      <div className="my-2 p-6 bg-white shadow rounded-lg w-full">
        <div>
          <h2 className="text-xl font-semibold mb-4">Product description</h2>
          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 gap-4 mb-4">
              <div className="grid grid-cols-2 gap-4">
                <TextField
                  label="Brand Name"
                  variant="outlined"
                  required
                  className="mt-2"
                  type="text"
                  name="brandName"
                  value={formData.brandName}
                  onChange={handleInputChange}
                  error={!!errors.brandName}
                  helperText={errors.brandName}
                />

                <TextField
                  label="Style No"
                  variant="outlined"
                  required
                  className="mt-2"
                  type="text"
                  name="styleNo"
                  value={formData.styleNo}
                  onChange={handleInputChange}
                  error={!!errors.styleNo}
                  helperText={errors.styleNo}
                />
              </div>

              {/* <TextField
                  label="Description"
                  variant="outlined"
                  required
                  className="mt-2"
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  error={!!errors.description}
                  helperText={errors.description}
                /> */}

              <Textareas
                rows={2.5}
                label="Description"
                value={formData.description}
                onChange={(e) => handleInputChanges("description", e.target.value)}
              />
              {reasonTouched && errors.description && (
                <p className="msRedColor">{errors.description}</p>
              )}

              <div>
                <TextField
                  required
                  label="Category"
                  name="Category"
                  aria-readonly
                  fullWidth
                  value={selectedOptions}
                  InputProps={{
                    readOnly: true,
                  }}
                  onClick={handleOpenModal}
                />
                {newModal && (
                  <Category open={newModal}
                    onClose={handleCloseModal}
                    onSelectedOptions={handleSelectedOptions}
                    onSelect={function (option: { category: string }, subSubCategory: { subcategory: string; }): void {
                      throw new Error('Function not implemented.');
                    }} />
                )}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <FormControl fullWidth className="mt-2">
                  <InputLabel id="demo-simple-select-label">
                    Product Weight
                  </InputLabel>
                  <Select
                    labelId="demo-simple-select-label"
                    id="demo-simple-select"
                    label="Product Weight"
                    value={formData.productWeight}
                    onChange={handleSelectChange}
                  >
                    <MenuItem disabled value="">
                      <p>Select product weight</p>
                    </MenuItem>
                    {weightOptions.map((option) => (
                      <MenuItem key={option.id} value={option.value}>
                        {option.name}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
                {errors.productWeight && (
                  <p className="text-red-500">{errors.productWeight}</p>
                )}

                <TextField
                  className="mt-2"
                  type="text"
                  name="hsnCode"
                  label="HSN Code"
                  variant="outlined"
                  value={formData.hsnCode}
                  onChange={handleInputChange}
                  error={!!errors.hsnCode}
                  helperText={errors.hsnCode}
                />
              </div>

              <div>
                <div className='flex'>
                  <TextField
                    fullWidth
                    label="Tags"
                    variant="outlined"
                    value={tagInputValue}
                    onChange={handleTagInputChange}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        handleAddTag();
                      }
                    }}
                  />
                  {isTyping && (
                    <MSButton
                      className="rounded-xl ml-2 m-auto"
                      color="bgRedMaroon"
                      text="Add"
                      onClick={handleAddTag}
                    />
                  )}
                </div>
                <div style={{ marginTop: '1rem' }}>
                  {Object.entries(formData.tags).map(([index, chip]) => (
                    <Chip
                      key={index}
                      label={chip}
                      onDelete={handleDeleteChip(Number(index))}
                      className='bg-[#F3E8E8] textPurple'
                      style={{ marginRight: '0.5rem', marginBottom: '0.5rem' }}
                    />
                  ))}
                </div>
              </div>
            </div>

            <div className='flex'>
              <div>
                {variantImages.length > 0 && (
                  <img
                    src={variantImages[0]}
                    alt="Variant 1"
                    style={{ maxWidth: '100px', maxHeight: '100px' }}
                    className="border-gray-500 ml-2 rounded-2xl"
                  />
                )}
              </div>

              <div>
                <Color
                  // formData={formData}
                  // setFormData={setFormData}
                  // disabled={!formData.productWeight || !formData.categoryPath || !formData.category}
                />
              </div>
            </div>

            <MSButton
              className="bgPurple w-1/2 my-10 rounded-full text-white"
              text="Next"
              type="submit"
              disabled={!formData.productWeight || !formData.categoryPath || !formData.category || variantImages.length === 0}
              onClick={handleButtonClick}
            />

          </form>
        </div>
      </div>
    </div>
  );
}

export default AddProduct;