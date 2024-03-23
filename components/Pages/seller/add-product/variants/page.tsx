"use client"
import { useEffect, useState } from "react";
import { Grid, Link, TextField, Box, FormControl, Select, MenuItem, SelectChangeEvent } from "@mui/material"; // Import SelectChangeEvent
import { validateRequiredField, validateOnlyNumbers } from "@/helpers/formValidation";
import { MSButton } from "@/components/Shared/button/page";

interface FormErrors {
  MRP: string | null;
  sellingPrice: string | null;
  transferPrice: string | null;
  GST: string | null;
}

const Variants: React.FC = () => {
  const [formData, setFormData] = useState({
    MRP: "",
    sellingPrice: "",
    transferPrice: "",
    GST: ""
  });

  const [errors, setErrors] = useState<FormErrors>({
    MRP: null,
    sellingPrice: null,
    transferPrice: null,
    GST: null
  });

  useEffect(() => {
    const existingFormData = JSON.parse(localStorage.getItem("formData") || "{}");
    setFormData((prevFormData) => ({
      ...prevFormData,
      ...existingFormData
    }));
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prevFormData) => ({
      ...prevFormData,
      [name]: value
    }));
    if (name === "MRP" || name === "sellingPrice" || name === "transferPrice" || name === "GST") {
      setErrors((prevErrors) => ({
        ...prevErrors,
        [name]: validateOnlyNumbers(value)
      }));
    } else {
      setErrors((prevErrors) => ({
        ...prevErrors,
        [name]: validateRequiredField(value)
      }));
    }
  };

  // Define separate handler for Select component
  const handleSelectChange = (event: SelectChangeEvent<string>) => {
    const { name, value } = event.target;
    setFormData((prevFormData) => ({
      ...prevFormData,
      [name]: value
    }));
    if (name === "GST") {
      setErrors((prevErrors) => ({
        ...prevErrors,
        [name]: validateRequiredField(value)
      }));
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const newErrors: FormErrors = {
      MRP: validateRequiredField(formData.MRP),
      sellingPrice: validateRequiredField(formData.sellingPrice),
      transferPrice: validateRequiredField(formData.transferPrice),
      GST: validateRequiredField(formData.GST)
    };
    setErrors(newErrors);
    if (Object.values(newErrors).every((error) => !error)) {
      const combinedFormData = {
        ...JSON.parse(localStorage.getItem("formData") || "{}"),
        MRP: parseInt(formData.MRP),
        sellingPrice: parseInt(formData.sellingPrice),
        transferPrice: parseInt(formData.transferPrice),
        GST: parseInt(formData.GST)
      };
      setFormData(combinedFormData as any); // Type casting to any to resolve the type error
      localStorage.setItem("formData", JSON.stringify(combinedFormData));
      // Redirect or perform any other action after successful submission
    }
  };

  return (
    <div className="my-8">
      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-2 gap-4">
          <TextField
            required
            placeholder="MRP *"
            className="w-full mx-2"
            onChange={handleInputChange}
            value={formData.MRP}
            name="MRP"
            error={!!errors.MRP}
            helperText={errors.MRP}
          />
          <TextField
            required
            placeholder="Selling Price *"
            className="w-full mx-2"
            onChange={handleInputChange}
            value={formData.sellingPrice}
            name="sellingPrice"
            error={!!errors.sellingPrice}
            helperText={errors.sellingPrice}
          />
        </div>
        <div className="grid grid-cols-2 gap-4 mt-2">
          <TextField
            required
            placeholder="Transfer Price *"
            className="w-full mx-2"
            onChange={handleInputChange}
            value={formData.transferPrice}
            name="transferPrice"
            error={!!errors.transferPrice}
            helperText={errors.transferPrice}
          />
          <Box>
            <FormControl fullWidth>
              <Select
                labelId="demo-simple-select-placeholder"
                id="demo-simple-select"
                placeholder="Placeholder *"
                value={formData.GST}
                onChange={handleSelectChange} // Use handleSelectChange for Select component
                displayEmpty
                renderValue={(selected) => {
                  if (!selected) {
                    return <em>GST *</em>;
                  }
                  return selected as string;
                }}
                inputProps={{ "aria-label": "Without label" }}
                name="GST"
              >
                <MenuItem disabled value="">
                  <p>Select GST</p>
                </MenuItem>
                <MenuItem value={10}>Ten</MenuItem>
                <MenuItem value={20}>Twenty</MenuItem>
                <MenuItem value={30}>Thirty</MenuItem>
              </Select>
            </FormControl>
            {errors.GST && (
              <p className="text-red-500">{errors.GST}</p>
            )}
          </Box>
        </div>

        <div className="text-right text-sm text-blue-600 mb-4">
          <Link href="#">View Price Breakdown</Link>
        </div>
        <div className="border mb-4 text-center">
          <div className="font-semibold text-lg py-4 bgSoftPeach">
            PAYOUT (YOU WILL GET)
          </div>
          <div className="p-4">
            <div className="flex justify-between mb-1">
              <span>CASH</span>
              <span>₹98.99</span>
            </div>
            <div className="border-t my-4" />
            <div className="flex justify-between mb-1">
              <span>TDS</span>
              <span>₹1.90</span>
            </div>
            <div className="border-t my-4" />
            <div className="flex justify-between mb-1">
              <span>TCS</span>
              <span>₹1.90</span>
            </div>
            <div className="border-t my-4" />
            <div className="flex justify-between mb-1">
              <span>GST ON Platform Charges</span>
              <span>₹7.20</span>
            </div>
          </div>
          <div className="bgPurple py-4">
            <div className="px-4 flex justify-between font-semibold text-lg">
              <span>NET PAYOUT</span>
              <span>₹104.70</span>
            </div>
          </div>
        </div>

        <div className="mb-4">
          <div className="font-semibold mb-2">Images (max. 5)</div>
          <div className="flex space-x-2">
            <div className="w-16 h-16 border-dashed border-2 border-gray-300 flex items-center justify-center">
              {/* <PlusIcon className="text-gray-400" /> */}
            </div>
            <div className="w-16 h-16 border-dashed border-2 border-gray-300 flex items-center justify-center">
              {/* <PlusIcon className="text-gray-400" /> */}
            </div>
            <div className="w-16 h-16 border-dashed border-2 border-gray-300 flex items-center justify-center">
              {/* <PlusIcon className="text-gray-400" /> */}
            </div>
            <div className="w-16 h-16 border-dashed border-2 border-gray-300 flex items-center justify-center">
              {/* <PlusIcon className="text-gray-400" /> */}
            </div>
            <div className="w-16 h-16 border-dashed border-2 border-gray-300 flex items-center justify-center">
              {/* <PlusIcon className="text-gray-400" /> */}
            </div>
          </div>
        </div>
        <Grid container spacing={2} className="py-12 justify-end">
          <Grid item xs={4}>
            <MSButton
              text="Cancel"
              className="bgSoftPeach textPurple rounded-full w-full"
            />
          </Grid>
          <Grid item xs={4}>
            <MSButton
              text="Next"
              className="bgPurple rounded-full w-full"
              //   onClick={submitForm}
              type="submit"
            />
          </Grid>
        </Grid>
      </form>
    </div>
  );
}
export default Variants;