"use client"
import { useEffect, useState } from "react";
import { Grid, TextField, Box, FormControl, Select, MenuItem, SelectChangeEvent, InputLabel, Button } from "@mui/material";
import { validateRequiredField, validateOnlyNumbers } from "@/helpers/formValidation";
import { MSButton } from "@/components/Shared/button/page";
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell, { tableCellClasses } from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import { styled } from '@mui/material/styles';
import ImageUpload from "../image-upload/page";
import { useQuery } from "@apollo/client";
import { GET_TAXES } from "@/graphql/queries/tax";
import { GET_CATEGORIES } from "@/graphql/queries/categorypath";
import { client, client2 } from "@/appolloClient";

interface FormErrors {
  MRP: string | null;
  sellingPrice: string | null;
  transferPrice: string | null;
  GST: string | null;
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

interface Category {
  parentName: string;
  parentId: string;
  hasProduct: boolean;
  fixedFeelessThanEq500: number;
  fixedFeelessThanEq1000: number;
  fixedFeegreaterThanEq1000: number;
  platformCommision: number;
}

interface CategoriesData {
  categories: Category[];
}

interface ProductForm {
  get(field: string): { value: number };
}

const StyledTableCell = styled(TableCell)(({ theme }) => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: theme.palette.common.black,
    color: theme.palette.common.white,
  },
  [`&.${tableCellClasses.body}`]: {
    fontSize: 14,
  },
}));

const StyledTableRow = styled(TableRow)(({ theme }) => ({
  '&:nth-of-type(odd)': {
    backgroundColor: theme.palette.action.hover,
  },
  '&:last-child td, &:last-child th': {
    border: 0,
  },
}));

function createData(
  name: string,
  calories: string,
) {
  return { name, calories };
}

const Variants: React.FC = () => {

  const { loading: categoriesLoading, error: categoriesError, data: categoriesData } = useQuery<CategoriesData>(GET_CATEGORIES, { client: client });
  const { loading: taxesLoading, error: taxesError, data } = useQuery<TaxesData>(GET_TAXES, { client: client2 });
  const [tax, setax] = useState<Tax[]>([]);
  const [fixedFeelessThanEq500, setFixedFeelessThanEq500] = useState<number>(0);
  const [fixedFeelessThanEq1000, setFixedFeelessThanEq1000] = useState<number>(0);
  const [fixedFeegreaterThanEq1000, setFixedFeegreaterThanEq1000] = useState<number>(0);
  const [sellingPrice, setSellingPrice] = useState<string>("");
  const [fixedFeeValue, setFixedFeeValue] = useState<number>(0);
  const [platformCommision, setPlatformCommision] = useState<number>(0);
  const [storedPlatformCommision, setStoredPlatformCommision] = useState<any>(null);
  const [getweight, setweight] = useState<any>(null);
  const [tpPcSpValue, setTpPcSpValue] = useState<number>(0);
  const [PCCValue, setPCCValue] = useState<number>(0);

  // const [TP_PC_SP, setTP_PC_SP] = useState<number>(0);
  const [GSTPrice, setGSTPrice] = useState<number>(0);

  const [taxAmounts, setTaxAmounts] = useState<number[]>([]);

  const [formData, setFormData] = useState({
    MRP: "",
    sellingPrice: "",
    transferPrice: "",
    GST: "",
    selectedColor: "",
    TDS: "",
    TCS: "",
    GSTOnPlatformCharges: "",
    netPayout: "",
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
    MRP: null,
    sellingPrice: null,
    transferPrice: null,
    GST: null,
    selectedColor: null
  });

  useEffect(() => {
    if (categoriesData && categoriesData.categories.length > 0) {
      const { fixedFeelessThanEq500, fixedFeelessThanEq1000, fixedFeegreaterThanEq1000 } = categoriesData.categories[0]; // Assuming there's only one category
      setFixedFeeValue(fixedFee());
    }
  }, [categoriesData]);

  const fixedFee = (): number => {
    const sellingPriceData = parseFloat(sellingPrice);
    const fixedFeeData = getFixedFee();

    if (sellingPriceData >= 1000) {
      return fixedFeeData.fixedFeegreaterThanEq1000;
    } else if (sellingPriceData >= 500 && sellingPriceData < 1000) {
      return fixedFeeData.fixedFeelessThanEq1000;
    } else {
      return fixedFeeData.fixedFeelessThanEq500;
    }
  };

  const getFixedFee = (): FixedFee => {
    return {
      fixedFeelessThanEq500: 0,
      fixedFeelessThanEq1000: 0,
      fixedFeegreaterThanEq1000: 0
    };
  };

  useEffect(() => {
    if (categoriesData && categoriesData.categories.length > 0) {
      const { fixedFeelessThanEq500, fixedFeelessThanEq1000, fixedFeegreaterThanEq1000 } = categoriesData.categories[0]; // Assuming there's only one category
      setFixedFeelessThanEq500(fixedFeelessThanEq500 || 0);
      setFixedFeelessThanEq1000(fixedFeelessThanEq1000 || 0);
      setFixedFeegreaterThanEq1000(fixedFeegreaterThanEq1000 || 0);
    }
  }, [categoriesData]);

  useEffect(() => {
    if (categoriesData) {
      if (parseFloat(sellingPrice) >= 1000) {
        setFixedFeeValue(
          categoriesData.categories[0]?.fixedFeegreaterThanEq1000 || 0
        );
      } else if (parseFloat(sellingPrice) >= 500 && parseFloat(sellingPrice) < 1000) {
        setFixedFeeValue(
          categoriesData.categories[0]?.fixedFeelessThanEq1000 || 0
        );
      } else {
        setFixedFeeValue(
          categoriesData.categories[0]?.fixedFeelessThanEq500 || 0
        );
      }
    }
  }, [sellingPrice, categoriesData]);

  useEffect(() => {
    const existingFormData = JSON.parse(localStorage.getItem("formData") || "{}");
    setFormData((prevFormData) => ({
      ...prevFormData,
      ...existingFormData
    }));
    const storedPlatformCommisionData = JSON.parse(localStorage.getItem("formData") || "{}");
    setStoredPlatformCommision(storedPlatformCommisionData.superCategory.platformCommision);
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

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prevFormData) => ({
      ...prevFormData,
      [name]: value
    }));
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
    if (name === "sellingPrice") {
      setSellingPrice(value);
    }
  };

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
    calculateTransferPrice(formData.MRP, formData.sellingPrice, value);
  };

  const calculateTransferPrice = (mrp: string, sellingPrice: string, gst: string) => {
    const transferPrice = parseFloat(sellingPrice);
    setFormData((prevFormData) => ({
      ...prevFormData,
      transferPrice: transferPrice.toFixed(2)
    }));
    calculateNetPayout(transferPrice);
  };

  const calculateNetPayout = (transferPrice: number) => {
    const TDS = 0.01 * parseFloat(formData.MRP);
    const TCS = 0.01 * parseFloat(formData.MRP);
    const GSTOnPlatformCharges = 0.01 * parseFloat(formData.MRP);
    const netPayout = parseFloat(formData.sellingPrice) + TDS + TCS + GSTOnPlatformCharges;
    setFormData((prevFormData) => ({
      ...prevFormData,
      TDS: TDS.toFixed(2),
      TCS: TCS.toFixed(2),
      GSTOnPlatformCharges: GSTOnPlatformCharges.toFixed(2),
      netPayout: netPayout.toFixed(2)
    }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const newErrors: FormErrors = {
      MRP: validateRequiredField(formData.MRP),
      sellingPrice: validateRequiredField(formData.sellingPrice),
      transferPrice: validateRequiredField(formData.transferPrice),
      GST: validateRequiredField(formData.GST),
      selectedColor: null
    };

    setErrors(newErrors);
    if (Object.values(newErrors).every((error) => !error)) {
      const pricecontrol = {
        MRP: parseInt(formData.MRP),
        sellingPrice: parseInt(formData.sellingPrice),
        GST: parseInt(formData.GST)
      };

      const combinedFormData = {
        ...JSON.parse(localStorage.getItem("formData") || "{}"),
        MRP: parseInt(formData.MRP),
        sellingPrice: parseInt(formData.sellingPrice),
        transferPrice: parseInt(formData.transferPrice),
        GST: parseInt(formData.GST),
        pricecontrol: pricecontrol
      };
      setFormData(combinedFormData as any);
      localStorage.setItem("formData", JSON.stringify(combinedFormData));
    }
  };

  useEffect(() => {
    const tp_pc_sp = storedPlatformCommision * parseFloat(sellingPrice);
    console.log("tp_pc_sp", tp_pc_sp)
    setTpPcSpValue(tp_pc_sp);
  }, [sellingPrice, storedPlatformCommision]);
  useEffect(() => {
    const calculateValues = (taxAmount: number = 0) => {
      const PCC = (parseFloat(sellingPrice) * 2) / 100;
      const TDSPrice = parseFloat(sellingPrice) / (100 + taxAmount);
      console.log("taxAmount",taxAmount)
      const TCSPrice = parseFloat(sellingPrice) / (100 + taxAmount);
      const fixedFeeValue = fixedFee();
      const GSTPrice = 0.01 * parseFloat(formData.MRP);
      const totalPrice = parseFloat(sellingPrice) - tpPcSpValue - fixedFeeValue - PCC - GSTPrice - TDSPrice - TCSPrice;
      let passTotalPrice: number | null;
      if (totalPrice < 0) {
        passTotalPrice = null;
      } else {
        passTotalPrice = totalPrice;
      }
  
      console.log("TDSP:", TDSPrice);
      console.log("TCSPrice:", TCSPrice);
      console.log("fixedFeeValue:", fixedFeeValue);
      console.log("GSTPrice:", GSTPrice);
      console.log("totalPrice:", totalPrice);
      console.log("passTotalPrice:", passTotalPrice);
  
      setFormData((prevFormData) => ({
        ...prevFormData,
        transferPrice: passTotalPrice !== null ? (Math.ceil(passTotalPrice * 100) / 100).toString() : "",
      }));
      setPCCValue(PCC); // Update PCCValue state
    };
  
    // If you have multiple taxAmounts, you might want to calculate the sum or choose a specific taxAmount here
    const sumTaxAmounts = taxAmounts.reduce((acc, curr) => acc + curr, 0);
    calculateValues(sumTaxAmounts); // Pass the sum of taxAmounts to the calculation function
  }, [sellingPrice, tpPcSpValue, formData.MRP, taxAmounts]);
  

  // useEffect(() => {
  //   const calculateValues = (taxAmount: number = 0) => {
  //     const PCC = (parseFloat(sellingPrice) * 2) / 100;
  //     const TDSPrice = parseFloat(sellingPrice) / (100 + taxAmount);
  //     console.log("taxAmount", taxAmount)
  //     const TCSPrice = parseFloat(sellingPrice) / (100 + taxAmount);
  //     const fixedFeeValue = fixedFee();
  //     const GSTPrice = 0.01 * parseFloat(formData.MRP);
  //     const totalPrice = parseFloat(sellingPrice) - tpPcSpValue - fixedFeeValue - PCC - GSTPrice - TDSPrice - TCSPrice;
  //     let passTotalPrice: number | null;
  //     if (totalPrice < 0) {
  //       passTotalPrice = null;
  //     } else {
  //       passTotalPrice = totalPrice;
  //     }
  
  //     console.log("TDSP:", TDSPrice);
  //     console.log("TCSPrice:", TCSPrice);
  //     console.log("fixedFeeValue:", fixedFeeValue);
  //     console.log("GSTPrice:", GSTPrice);
  //     console.log("totalPrice:", totalPrice);
  //     console.log("passTotalPrice:", passTotalPrice);
  
  //     setFormData((prevFormData) => ({
  //       ...prevFormData,
  //       transferPrice: passTotalPrice !== null ? (Math.ceil(passTotalPrice * 100) / 100).toString() : "",
  //     }));
  //     setPCCValue(PCC);
  //   };
  
  
  //   const firstTaxAmount = taxAmounts.length > 0 ? taxAmounts[0] : 0;
  //   calculateValues(firstTaxAmount); 
  // }, [sellingPrice, tpPcSpValue, formData.MRP, taxAmounts]);
  

  // const gstCalculation = () => {
  //   const getgst = TP_PC_SP + fixedFeeValue + PCC;
  //   const calculatedGSTPrice = (getgst * 18) / 100;
  //   setGSTPrice(calculatedGSTPrice);
  // };

  useEffect(() => {
    const getgst = tpPcSpValue + fixedFeeValue + PCCValue;
    console.log("tpPcSpValue===========>",tpPcSpValue)  
    console.log("fixedFeeValue===========>",fixedFeeValue)  
    console.log("PCCValue===========>",PCCValue)  
    const calculatedGSTPrice = (getgst * 18) / 100;
    setGSTPrice(calculatedGSTPrice);
    console.log("GST===========>",calculatedGSTPrice)
  }, [tpPcSpValue, fixedFeeValue, PCCValue]);

  if (categoriesLoading || taxesLoading) return <p>Loading...</p>;
  if (categoriesError || taxesError) return <p>Error</p>;

  return (
    <div className="my-8">
      <p> PCC=== {PCCValue}</p>
      {/* <div>
        {tax.map((item) => (
          <p key={item.id}>{item.taxName}: {item.taxAmount}</p>
        ))}
      </div> */}
      {/* <div>
        {taxAmounts.map((amount, index) => (
          <p key={index}>Tax Amount {index + 1}: {amount}</p>
        ))}
      </div> */}
      <Button variant="outlined" className="mb-5 ml-3">{formData.selectedColor}</Button>
      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-2 gap-4">
          <TextField
            required
            label="MRP"
            variant="outlined"
            className="w-full mx-2"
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
            label="Transfer Price"
            variant="outlined"
            className="w-full mx-2"
            onChange={handleInputChange}
            value={formData.transferPrice}
            name="transferPrice"
            error={!!errors.transferPrice}
            helperText={errors.transferPrice}
            disabled
          />
          <Box>
            <FormControl fullWidth>
              <InputLabel id="demo-simple-select-label">GST *</InputLabel>
              <Select
                labelId="demo-simple-select-placeholder"
                id="demo-simple-select"
                label="GST *"
                value={formData.GST}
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
              <p className="text-red-500">{errors.GST}</p>
            )}
          </Box>
        </div>
        <div className="mt-2 mb-5">
          <Accordion>
            <AccordionSummary
              expandIcon={<ExpandMoreIcon
                className="text-white"
              />}
              aria-controls="panel1-content"
              id="panel1-header"
              className="bg-red-950 text-white rounded-lg"
            >
              Price Breakdown
            </AccordionSummary>
            <AccordionDetails>
              <TableContainer component={Paper}>
                <div className="flex justify-between mt-2">
                  <p>Commision</p>
                  <p>00.00</p>
                </div>
                <div className="flex justify-between mt-2">
                  <p>Fixed Fee</p>
                  <p>00.00</p>
                </div>
                <div className="flex justify-between mt-2">
                  <p>PCC</p>
                  <p>{PCCValue}</p>
                </div>
                <div className="flex justify-between mt-2">
                  <p>Delivery Charges</p>
                  <p>00.00</p>
                </div>
                <div className="flex justify-between mt-2">
                  <p>GST</p>
                  <p>00.00</p>
                </div>
                <div className="flex justify-between mt-2">
                  <p>TCS</p>
                  <p>00.00</p>
                </div>
                <div className="flex justify-between mt-2">
                  <p>TDS</p>
                  <p>{ }</p>
                </div>
                <div className="flex justify-between border-dashed border-t-2 border-sky-500 mb-5">
                  <p className="ml-4 mt-3">TRANSFER PRICE</p>
                  <p className="mr-3 mt-3">₹{formData.transferPrice}</p>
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
              <span>₹{formData.sellingPrice}</span>
            </div>
            <div className="border-t my-4" />
            <div className="flex justify-between mb-1">
              <span>TDS</span>
              <span>₹{formData.TDS}</span>
            </div>
            <div className="border-t my-4" />
            <div className="flex justify-between mb-1">
              <span>TCS</span>
              <span>₹{formData.TCS}</span>
            </div>
            <div className="border-t my-4" />
            <div className="flex justify-between mb-1">
              <span>GST ON Platform Charges</span>
              <span>₹{formData.GSTOnPlatformCharges}</span>
            </div>
          </div>
          <div className="bgPurple py-4">
            <div className="px-4 flex justify-between font-semibold text-lg">
              <span>NET PAYOUT</span>
              <span>₹{formData.netPayout}</span>
            </div>
          </div>
        </div>
        <div className="mb-4">
          <div className="font-semibold mb-2">Images (max. 5)</div>
          <ImageUpload />
          <div className="flex space-x-2">
            {/* <div className="w-16 h-16 border-dashed border-2 border-gray-300 flex items-center justify-center"> */}
            {/* <PlusIcon className="text-gray-400" /> */}
            {/* </div> */}
          </div>
          {/* <div className="flex space-x-2">
            <div className="w-16 h-16 border-dashed border-2 border-gray-300 flex items-center justify-center">
            </div>
            <div className="w-16 h-16 border-dashed border-2 border-gray-300 flex items-center justify-center">
            </div>
            <div className="w-16 h-16 border-dashed border-2 border-gray-300 flex items-center justify-center">
            </div>
            <div className="w-16 h-16 border-dashed border-2 border-gray-300 flex items-center justify-center">
            </div>
            <div className="w-16 h-16 border-dashed border-2 border-gray-300 flex items-center justify-center">
            </div>
          </div> */}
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
              text="Done"
              className="bgPurple rounded-full w-full"
              type="submit"
            />
          </Grid>
        </Grid>
      </form>
    </div>
  );
}

export default Variants;