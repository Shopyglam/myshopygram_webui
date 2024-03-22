"use client";
import React, { useEffect, useState } from "react";
import { FormControl, MenuItem, Select, Box, TextField } from "@mui/material";
import { SelectChangeEvent } from "@mui/material/Select";
import ProductMenu from "./product-menu/page";
import { validateRequiredField } from "@/helpers/formValidation";
import { MSButton } from "@/components/Shared/button/page";
interface FormErrors {
  brandName: string;
  styleNo: string;
  category: string;
  description: string;
  productWeight: string;
  hsnCode: string;
  tags: string;
  // age: string;
}
const AddProduct = () => {
  const [formData, setFormData] = useState({
    brandName: "",
    styleNo: "",
    category: "",
    description: "",
    productWeight: "",
    hsnCode: "",
    tags: "",
    // age: ""
  });

  const [errors, setErrors] = useState<FormErrors>({
    brandName: "",
    styleNo: "",
    category: "",
    description: "",
    productWeight: "",
    hsnCode: "",
    tags: "",
    // age: ""
  });

  useEffect(() => {
    const existingFormData = JSON.parse(localStorage.getItem("formData") || "{}");
    setFormData(existingFormData);
  }, []);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prevFormData) => ({
      ...prevFormData,
      [name]: value
    }));
    setErrors((prevErrors) => ({
      ...prevErrors,
      [name]: validateRequiredField(value)
    }));
  };

  const handleSelectChange = (event: SelectChangeEvent<string>) => {
    const value = event.target.value;
    setFormData((prevFormData) => ({
      ...prevFormData,
      productWeight: value
    }));
    setErrors((prevErrors) => ({
      ...prevErrors,
      productWeight: validateRequiredField(value)
    }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const newErrors: FormErrors = {
      brandName: validateRequiredField(formData.brandName),
      styleNo: validateRequiredField(formData.styleNo),
      category: validateRequiredField(formData.category),
      description: validateRequiredField(formData.description),
      productWeight: validateRequiredField(formData.productWeight),
      hsnCode: validateRequiredField(formData.hsnCode),
      tags: validateRequiredField(formData.tags),
      // age: validateRequiredField(formData.age)
    };
    setErrors(newErrors);
    if (Object.values(newErrors).every(error => !error)) {
      const combinedFormData = { ...formData };
      localStorage.setItem("formData", JSON.stringify(combinedFormData));
      window.location.href = "/seller/add-product/variants";
    }
  };


  return (
    <div className="flex mt-5">
      <div className="w-1/3 mr-4" style={{ boxShadow: "0px 4px 15px 0px #00000040", height: "260px" }}>
        <ProductMenu />
      </div>

      <div className="my-2 p-6 bg-white shadow rounded-lg w-full">
        <div>
          <h2 className="text-xl font-semibold mb-4">Product description</h2>
          <form onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 gap-4 mb-4">
              <div className="grid grid-cols-2 gap-4">
                <TextField
                  required
                  className="mt-2"
                  type="text"
                  name="brandName"
                  value={formData.brandName}
                  onChange={handleInputChange}
                  placeholder="Brand Name *"
                  error={!!errors.brandName}
                  helperText={errors.brandName}
                />

                <TextField
                  required
                  className="mt-2"
                  type="text"
                  name="styleNo"
                  value={formData.styleNo}
                  onChange={handleInputChange}
                  placeholder="Style No *"
                  error={!!errors.styleNo}
                  helperText={errors.styleNo}
                />

              </div>
              <TextField
                required
                className="mt-2"
                type="text"
                name="category"
                value={formData.category}
                onChange={handleInputChange}
                placeholder="Category *"
                error={!!errors.category}
                helperText={errors.category}
              />

              <TextField
                required
                className="mt-2"
                placeholder="Description *"
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                error={!!errors.description}
                helperText={errors.description}
              />
              <div className="grid grid-cols-2 gap-4">
                <Box>
                  <FormControl fullWidth>
                    <Select
                      labelId="demo-simple-select-placeholder"
                      id="demo-simple-select"
                      placeholder="Placeholder"
                      value={formData.productWeight}
                      onChange={handleSelectChange}
                      displayEmpty
                      renderValue={(selected) => {
                        if (!selected) {
                          return <em>Placeholder *</em>;
                        }
                        return selected as string;
                      }}
                      inputProps={{ "aria-label": "Without label" }}
                    >
                      <MenuItem disabled value="">
                        <p>Select product weight</p>
                      </MenuItem>
                      <MenuItem value={10}>Ten</MenuItem>
                      <MenuItem value={20}>Twenty</MenuItem>
                      <MenuItem value={30}>Thirty</MenuItem>
                    </Select>
                  </FormControl>
                  {errors.productWeight && (
                    <p className="text-red-500">{errors.productWeight}</p>
                  )}
                </Box>
                <TextField
                  className="mt-2"
                  type="text"
                  name="hsnCode"
                  value={formData.hsnCode}
                  onChange={handleInputChange}
                  placeholder="HSN Code"
                  error={!!errors.hsnCode}
                  helperText={errors.hsnCode}
                />
              </div>
              <TextField
                className="mt-2"
                type="text"
                name="tags"
                value={formData.tags}
                onChange={handleInputChange}
                placeholder="Tags *"
                error={!!errors.tags}
                helperText={errors.tags}
              />
            </div>
            <button type="submit">Submit</button>
          </form>

          <div style={{ boxShadow: "0px 4px 15px 0px #00000040" }}>
            <div className="p-10">
              <h2 className="text-lg font-semibold">Product Media</h2>
              <div className="mt-4 flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-5">
                <div className="flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-lg" style={{ height: "96", width: "96" }}>
                  <span className="mt-2 text-sm text-gray-500">
                    Upload Image
                  </span>
                </div>
                <div className="flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-lg" style={{ height: "96", width: "96" }}>
                  <span className="mt-2 text-sm text-gray-500">Add Video</span>
                </div>
                <div className="flex flex-wrap space-x-2">
                  <img
                    alt="Product media"
                    className="rounded-lg"
                    height="96"
                    src="https://prod-shopy-assets.s3.ap-south-1.amazonaws.com/products/5_17012677751557_shopygram_image.webp"
                    style={{
                      objectFit: "cover",
                    }}
                    width="96"
                  />
                  <img
                    alt="Product media"
                    className="rounded-lg"
                    height="96"
                    src="https://prod-shopy-assets.s3.ap-south-1.amazonaws.com/products/5_17012658516322_shopygram_image.webp"
                    style={{
                      objectFit: "cover",
                    }}
                    width="96"
                  />
                  <img
                    alt="Product media"
                    className="rounded-lg"
                    height="96"
                    src="https://prod-shopy-assets.s3.ap-south-1.amazonaws.com/products/5_17017249985009_shopygram_image.webp"
                    style={{
                      objectFit: "cover",
                    }}
                    width="96"
                  />
                  <img
                    alt="Product media"
                    className="rounded-lg"
                    height="96"
                    src="https://prod-shopy-assets.s3.ap-south-1.amazonaws.com/products/5_17012707305278_shopygram_image.webp"
                    style={{
                      objectFit: "cover",
                    }}
                    width="96"
                  />
                  <img
                    alt="Product media"
                    className="rounded-lg"
                    height="96"
                    src="https://cdn.myshopyglam.com/products/5_17060229773202_shopygram_image.webp"
                    style={{
                      objectFit: "cover",
                    }}
                    width="96"
                  />
                </div>
              </div>
            </div>
          </div>
          <MSButton
            className="bgPurple w-1/2 my-10 rounded-full text-white"
            text="Next"
          />
        </div>
      </div>
    </div>
  );
}
export default AddProduct;