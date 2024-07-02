"use client"
import { useEffect, useState } from "react";
import { Grid, TextField, Box, FormControl, Select, MenuItem, SelectChangeEvent, InputLabel, Button } from "@mui/material";
import { validateRequiredField, validateOnlyNumbers } from "@/helpers/formValidation";
import { MSButton } from "@/components/Shared/button/page";
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import TableCell, { tableCellClasses } from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import { styled } from '@mui/material/styles';
import ImageUpload from "../image-upload/page";
import { useQuery } from "@apollo/client";
import { GET_TAXES } from "@/graphql/queries/tax";
import { GET_All_CATEGORIES } from "@/graphql/queries/categorypath";
import { client, client2 } from "@/appolloClient";
import { Color, Variant } from "@/core/interface/variant";

interface FormErrors {
  MRP: string; 
  sellingPrice: string; 
  transferPrice: string; 
  GST: string; 
  selectedColor: string | null;
}
interface FixedFee {
  fixedFeelessThanEq500: number;
  fixedFeelessThanEq1000: number;
  fixedFeegreaterThanEq1000: number;
}
interface Tax {
  id: string;
  childtaxId: string;
  taxName: string;
  childTaxes: string;
  taxComputation: string;
  taxAmount: number;
  fiscalPositioning: string;
  active: boolean;
  isVisibleToVendor: boolean;
}
interface TaxesData {
  taxes: Tax[];
}
interface Weight {
  weightValue: number;
}
interface Category {
  parentName: string;
  parentId: string;
  hasProduct: boolean;
  fixedFeelessThanEq500: number;
  fixedFeelessThanEq1000: number;
  fixedFeegreaterThanEq1000: number;
  platformCommision: number;
}

const Variants: React.FC = () => {

  // const { loading: categoriesLoading, error: categoriesError, data: categoriesData } = useQuery<CategoriesData>(GET_All_CATEGORIES, { client: client });
  const { loading: taxesLoading, error: taxesError, data } = useQuery<TaxesData>(GET_TAXES, { client: client2 });
  const [tax, setax] = useState<Tax[]>([]);
  const [sellingPrice, setSellingPrice] = useState<number>(0);
  const [storedPlatformCommision, setStoredPlatformCommision] = useState<number>(0);
  const [storedfixedFee, setStoredfixedFee] = useState<number>(0);
  const [getweight, setweight] = useState<number>(0);
  const [commission, setCommission] = useState(0);
  const [PCCValue, setPCCValue] = useState<number>(0);
  const [platformCommission, setPlatformCommission] = useState<number>(0);
  const [calculatedGSTPrice, setCalculatedGSTPrice] = useState<number>(0);
  const [TCSPrice, setTCSPrice] = useState<number>(0);
  const [TDSPrice, setTDSPrice] = useState<number>(0);
  const [transferPrice, setTransferPrice] = useState<number>(0);
  const [netPayout, setNetPayOutValue] = useState<number>(0);
  const [getgst, setGetGST] = useState<number>(0);
  const [deliveryCharges, setDeliveryCharges] = useState<number>(0);
  const [GSTPrice, setGSTPrice] = useState<number>(0);
  const [taxAmounts, setTaxAmounts] = useState<number[]>([]);
  const [errorMessage, setErrorMessage] = useState('');
  const [selectedColor, setSelectedColor] = useState<Color | null>(null);


  const [formData, setFormData] = useState({
    MRP: 0,
    sellingPrice: 0,
    transferPrice: 0,
    GST: 0,
    selectedColor: "",
    TDS: 0,
    TCS: 0,
    GSTOnPlatformCharges: 0,
    netPayout: 0,
  });
  
  useEffect(() => {
    if (data && data.taxes) {
      setax(data.taxes);
    }
  }, [data]);
  useEffect(() => {
    if (data && data.taxes) {
      const amounts = data.taxes.map((item: Tax) => item.taxAmount);
      setTaxAmounts(amounts);
    }
  }, [data]);
  const [errors, setErrors] = useState<FormErrors>({
    MRP: '',
    sellingPrice: '',
    transferPrice: '',
    GST: '',
    selectedColor: ''
  });

  useEffect(() => {
    const storedPlatformCommisionData = JSON.parse(localStorage.getItem("formData") || "{}");
    setStoredPlatformCommision(storedPlatformCommisionData.category.platformCommision);
  }, []);

  useEffect(() => {
    const storedfixedFeeData = JSON.parse(localStorage.getItem("formData") || "{}");
    setStoredfixedFee(storedfixedFeeData.category.fixedFeegreaterThanEq1000);
  }, []);

  useEffect(() => {
    const existingFormData = JSON.parse(localStorage.getItem("formData") || "{}");
    setFormData((prevFormData) => ({
      ...prevFormData,
      ...existingFormData
    }));

    const getweight = JSON.parse(localStorage.getItem("formData") || "{}");
    setweight(getweight.productWeight);
  }, []);

  useEffect(() => {
    const storedColor = localStorage.getItem('color');
    if (storedColor) {
      const parsedColor: Color = JSON.parse(storedColor);
      setSelectedColor(parsedColor);
    }
  }, []);

  const weights: Weight[] = [
    { weightValue: 499 },
    { weightValue: 999 },
    { weightValue: 1499 },
    { weightValue: 1999 },
    { weightValue: 2499 },
    { weightValue: 2999 },
    { weightValue: 3499 },
    { weightValue: 3999 },
    { weightValue: 4499 },
    { weightValue: 4999 },
  ];
  const deliveryChargesMapping: { [key: number]: number } = {
    499: 50,
    999: 100,
    1499: 150,
    1999: 200,
    2499: 250,
    2999: 300,
    3499: 350,
    3999: 400,
    4499: 450,
    4999: 500,
  };

  useEffect(() => {
    if (getweight) {
      const weightValue = getweight;
      const charges = deliveryChargesMapping[weightValue] || 0;
      setDeliveryCharges(charges);
    }
  }, [getweight]);
  // fixedFee

  useEffect(() => {
    calculateTransferPrice(formData.MRP, formData.sellingPrice, formData.GST);
  }, [formData.MRP, formData.sellingPrice, formData.GST, storedPlatformCommision, storedfixedFee, getweight]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    
    setFormData((prevFormData) => {
      const updatedFormData = {
        ...prevFormData,
        [name]: value
      };

      if (['MRP', 'sellingPrice', 'GST'].includes(name)) {
        calculateTransferPrice(updatedFormData.MRP, updatedFormData.sellingPrice, updatedFormData.GST);
      }

      return updatedFormData;
    });

    // Validate the inputs
    if (name === "MRP" || name === "GST") {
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

  const handleSelectChange = (event: SelectChangeEvent<string>) => {
    const { name, value } = event.target;
    setFormData((prevFormData) => ({
      ...prevFormData,
      [name]: name === "GST" ? parseFloat(value) : value
    }));
    if (name === "GST") {
      setErrors((prevErrors) => ({
        ...prevErrors,
        [name]: validateRequiredField(value)
      }));
    }
  };

  const calculateTransferPrice = (mrp: number, sellingPrice: number, gst: number) => {
    let sellingValue = sellingPrice;

    if (mrp > 5000) {
      setErrorMessage('MRP should not be more than 5000');
      return;
    } else {
      setErrorMessage('');
    }
    
    // COMMISSION
    const commisionValue = (storedPlatformCommision * 1) / 100 * sellingValue;
    setCommission(commisionValue);
    
    // PCC
    const PCCValue = (sellingValue * 2) / 100;
    setPCCValue(PCCValue);
    
    // GST Clc
    const setGSTValue = ((commisionValue + storedfixedFee + PCCValue) * 18 / 100) ;
    setCalculatedGSTPrice(setGSTValue);

    // TCS                          
    const tcsValue =  (sellingValue / (100+10));   // Inserting TAX value replace 10 value
    setTCSPrice(tcsValue);

    // TDS
    const tdsValue = (sellingValue / (100+10));   // Inserting TAX value replace 10 value
    setTDSPrice(tdsValue);

    // Transfer Price
    let transferPrice = (sellingValue) - commisionValue - PCCValue - setGSTValue - tcsValue - tdsValue - deliveryCharges - storedfixedFee;
    setTransferPrice(transferPrice);

    if (transferPrice < 0) {
      setTransferPrice(transferPrice = 0);
    }  

    // Net Payout
    const netValue = transferPrice + tcsValue + tdsValue + setGSTValue;
    setNetPayOutValue(netValue);
    
    setFormData((prevFormData) => ({
      ...prevFormData,
      transferPrice: parseFloat(transferPrice.toFixed(2))
    }));
  };


  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const newErrors: FormErrors = {
        MRP: validateRequiredField(formData.MRP.toString()),
        sellingPrice: validateRequiredField(formData.sellingPrice.toString()),
        transferPrice: validateRequiredField(formData.transferPrice.toString()),
        GST: validateRequiredField(formData.GST.toString()),
        selectedColor: null
    };

    setErrors(newErrors);
    if (Object.values(newErrors).every((error) => !error)) {
      const variantData: Variant = {
        color: [
          {
            id: selectedColor?.id,
            name: selectedColor?.name,
            colorCode:selectedColor?.colorCode,
            status: 21,                     // Modified Status
            assets: variantImages
          }
        ],

        sizes: [
          {
            mrp: formData.MRP,
            sellingPrice: formData.sellingPrice,
            gsttaxid: formData.GST,
            // transferPrice: formData.transferPrice,
          }
        ]
      };

      const combinedFormData = {
        ...JSON.parse(localStorage.getItem("formData") || "{}"),
        variant : variantData
      };
      setFormData(combinedFormData as any);
      localStorage.setItem("formData", JSON.stringify(combinedFormData));
    }
  };

const [variantImages, setVariantImages] = useState<string[]>([]);

const handleImagesChange = (images: string[]) => {
    setVariantImages(images);
};
const isButtonEnabled = variantImages.length > 0 && transferPrice;     //  Done Button Handle

const handleDoneClick = () => {
  localStorage.setItem('variantImages', JSON.stringify(variantImages));
  window.location.href = '/seller/add-product';
};
const disabled = transferPrice <= 0;

  return (
    <div className="my-8">
      <Button variant="outlined" className="mb-5 ml-3">{'hiii'}</Button>
      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-2 gap-2 mt-2">
          <TextField
            required
            label="MRP"
            variant="outlined"
            className="mx-2"
            onChange={handleInputChange}
            value={formData.MRP}
            name="MRP"
            error={!!errors.MRP}
            helperText={errors.MRP}
          />
          <TextField
            required
            label="Selling Price"
            variant="outlined"
            className="mx-2"
            onChange={handleInputChange}
            value={formData.sellingPrice}
            name="sellingPrice"
            error={!!errors.sellingPrice}
            helperText={errors.sellingPrice}
          />
        </div>
        <div className="grid grid-cols-2 gap-2 mt-4">
          <TextField
            required
            label="Transfer Price"
            variant="outlined"
            className="mx-2"
            onChange={handleInputChange}
            value={transferPrice.toFixed(2)}
            name="transferPrice"
            error={!!errors.transferPrice}
            helperText={errors.transferPrice}
            disabled
          />
          <FormControl fullWidth className="px-2">
            <InputLabel className="ml-2">GST *</InputLabel>
            <Select
              label="GST *"
              value={formData.GST.toString()} 
              onChange={handleSelectChange}
              displayEmpty
              renderValue={(selected) => {
                return selected as string;
              }}
              inputProps={{ "aria-label": "Without label" }}
              name="GST"
            >
              <MenuItem disabled value="">
                <p>Select GST</p>
              </MenuItem>
              <MenuItem value={5}>5%</MenuItem>
              <MenuItem value={12}>12%</MenuItem>
              <MenuItem value={18}>18%</MenuItem>
              <MenuItem value={28}>28%</MenuItem>
            </Select>
          </FormControl>
          {errors.GST && (
            <p className="msRedColor">{errors.GST}</p>
          )}
        </div>
        <div className="mt-2 mb-5 p-2">
          <Accordion  disabled={disabled}>
            <AccordionSummary
              expandIcon={<ExpandMoreIcon className="msWhiteColor"/>}
              aria-controls="panel1-content"
              id="panel1-header"
              className="bgPurple msWhiteColor rounded-lg"
            >
              Price Breakdown 
            </AccordionSummary>
            <AccordionDetails>
              <TableContainer component={Paper} className="bg-[#e1ecf4]">
                <div className="flex justify-between mt-2 px-3">
                  <p>Commision</p>
                  <p> - {commission.toFixed(2)} &#8377;</p>
                </div>
                <div className="flex justify-between mt-2 px-3">
                  <p>Fixed Fee</p>
                  <p> - {storedfixedFee} &#8377;</p>
                </div>
                <div className="flex justify-between mt-2 px-3">
                  <p>PCC</p>
                  <p> - {PCCValue.toFixed(2)} &#8377;</p>
                </div>
                <div className="flex justify-between mt-2 px-3">
                  <p>Delivery Charges</p>
                  <p> - {deliveryCharges} &#8377;</p>
                </div>
                <div className="flex justify-between mt-2 px-3">
                  <p>GST</p>
                  <p> - {calculatedGSTPrice.toFixed(2)} &#8377;</p>
                </div>
                <div className="flex justify-between mt-2 px-3">
                  <p>TCS</p>
                  <p> - {TCSPrice.toFixed(2)} &#8377;</p>
                </div>
                <div className="flex justify-between mt-2 px-3">
                  <p>TDS</p>
                  <p> - {TDSPrice.toFixed(2)} &#8377;</p>
                </div>
                <div className="flex justify-between border-dashed border-t-2 border-sky-500 mb-5">
                  <p className="ml-4 mt-3">TRANSFER PRICE</p>
                  <p className="mr-3 mt-3">{transferPrice.toFixed(2)}  &#8377;</p>
                </div>
              </TableContainer>
            </AccordionDetails>
          </Accordion>
        </div>
        <div className="border mb-4 text-center">
          <div className="font-semibold text-lg py-4 bgSoftPeach">
            PAYOUT (YOU WILL GET)
          </div>
          <div className="p-4">
            <div className="flex justify-between mb-1">
              <span>CASH</span>
              <span>{transferPrice.toFixed(2)} &#8377; </span>
            </div>
            <div className="border-t my-4" />
            <div className="flex justify-between mb-1">
              <span>TDS</span>
              <span>{TDSPrice.toFixed(2)} &#8377;</span>
            </div>
            <div className="border-t my-4" />
            <div className="flex justify-between mb-1">
              <span>TCS</span>
              <span>{TCSPrice.toFixed(2)} &#8377;</span>
            </div>
            <div className="border-t my-4" />
            <div className="flex justify-between mb-1">
              <span>GST ON Platform Charges</span>
              <span>₹{calculatedGSTPrice.toFixed(2)} &#8377;</span>
            </div>
          </div>
          <div className="bgPurple py-4">
            <div className="px-4 flex justify-between font-semibold text-lg">
              <span className="msWhiteColor">NET PAYOUT</span>
              <span className="msWhiteColor">{netPayout.toFixed(2)}  &#8377;</span>
            </div>
          </div>
        </div>
        <div className="mb-4">
          <div className="font-semibold mb-2 ml-3">Images (max. 5)</div>

          {/* Images Uploaded */}
          <ImageUpload onImagesChange={handleImagesChange} />

        </div>
        <Grid container spacing={2} className="py-12 justify-end">
          <Grid item xs={4}>
            <MSButton
              text="Cancel"
              className="bgSoftPeach textPurple rounded-full w-full"
              onClick={handleDoneClick}
            />
          </Grid>
          <Grid item xs={4}>
             <MSButton
                text="Done"
                className={`bgPurple rounded-full w-full ${isButtonEnabled ? '' : 'opacity-50 cursor-not-allowed'}`}
                type="submit"
                disabled={!isButtonEnabled}
                onClick={handleDoneClick}
            />
          </Grid>
        </Grid>
      </form>
    </div>
  );
}

export default Variants;