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
import { GET_WEIGHTS } from '@/graphql/queries/weight';
import Category from './category/page';
import { client } from '@/appolloClient';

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
    category: "",
    description: "",
    productWeight: "",
    hsnCode: "",
    tags: {} as ChipData,
    new: ""
  });

  const [errors, setErrors] = useState({
    brandName: "",
    styleNo: "",
    category: "",
    description: "",
    productWeight: "",
    hsnCode: "",
    new: ""
  });

  const { loading, error, data } = useQuery<WeightData>(GET_WEIGHTS, { client: client });
  const [weightOptions, setWeightOptions] = useState<WeightOption[]>([]);
  const [newModal, setNewModal] = useState<boolean>(false);
  const [selectedOptions, setSelectedOptions] = useState<string>('');

  useEffect(() => {
    if (data && data.weights) {
      setWeightOptions(data.weights);
    }
  }, [data]);

  useEffect(() => {
    const storedFormData = localStorage.getItem('formData');
    if (storedFormData) {
      const parsedFormData = JSON.parse(storedFormData);
      setSelectedOptions(parsedFormData.category);
      setFormData(prevState => ({ ...prevState, category: parsedFormData.category }));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("formData", JSON.stringify(formData));
  }, [formData]);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prevFormData) => ({
      ...prevFormData,
      [name]: value,
    }));
    if (name === "styleNo" || name === "hsnCode") {
      setErrors((prevErrors) => ({
        ...prevErrors,
        [name]: validateOnlyNumbers(value),
      }));
    } else {
      setErrors((prevErrors) => ({
        ...prevErrors,
        [name]: validateRequiredField(value),
      }));
    }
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
      description: validateRequiredField(formData.description),
      productWeight: validateRequiredField(formData.productWeight),
      hsnCode: validateOnlyNumbers(formData.hsnCode),
      new: validateRequiredField(formData.new)
    };
    setErrors(newErrors);
    if (Object.values(newErrors).every(error => !error)) {
    }
  };
  function handleCategoryOnClick() {
    console.log("hii");

    setCategoryModal(true);
  }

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

  const handleSelectedOptions = (options: string) => {
    setSelectedOptions(options);
    setFormData((prevFormData) => ({
      ...prevFormData,
      category: options
    }));
  };
  const handleButtonClick = () => {
    window.location.href = "/seller/add-product/size/";
  };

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
                  <Category open={newModal} onClose={handleCloseModal} onSelectedOptions={handleSelectedOptions} onSelect={function (option: { category: string; subcategory: string; }): void {
                    throw new Error('Function not implemented.');
                  }} />
                )}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <TextField
                  label="Description"
                  variant="outlined"
                  required
                  className="mt-2"
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  error={!!errors.description}
                  helperText={errors.description}
                />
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
              </div>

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
              <div>
                <TextField
                  fullWidth
                  label="Tags"
                  variant="outlined"
                  onKeyDown={handleInputKeyDownChips}
                />
                <div style={{ marginTop: '1rem' }}>
                  {Object.entries(formData.tags).map(([index, chip]) => (
                    <Chip
                      key={index}
                      label={chip}
                      onDelete={handleDeleteChip(Number(index))}
                      style={{ marginRight: '0.5rem', marginBottom: '0.5rem' }}
                    />
                  ))}
                </div>
              </div>
            </div>

            <Color formData={formData} setFormData={setFormData} />
            <MSButton
              className="bgPurple w-1/2 my-10 rounded-full text-white"
              text="Next"
              type="submit"
              onClick={handleButtonClick}
            />

          </form>
        </div>
      </div>
    </div>
  );
}

export default AddProduct;

