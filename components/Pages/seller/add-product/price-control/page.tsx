'use client'
// import { MSButton } from '@/components/Shared/button/page';
// import { Table, TableBody, TableCell, TableHead, TableRow, TextField, Select, MenuItem } from '@mui/material';
// import { useEffect, useState } from 'react';

// interface SelectedSizes {
//   [key: string]: {
//     mrp: string;
//     selectGST: string;
//     sellingprice: string;
//     count: number;
//   };
// }

// const PriceControl: React.FC = () => {
//   const [selectedSizes, setSelectedSizes] = useState<SelectedSizes>({});
//   const [formData, setFormData] = useState<{ selectedSizes: SelectedSizes }>({ selectedSizes: {} });

//   useEffect(() => {
//     const existingFormData = JSON.parse(localStorage.getItem('formData') || '{}');
//     setFormData(existingFormData);
//     setSelectedSizes(existingFormData.selectedSizes || {});
//   }, []);

//   const handleInputChange = (size: string, value: string) => {
//     const updatedSelectedSizes = {
//       ...selectedSizes,
//       [size]: {
//         mrp: value,
//         selectGST: selectedSizes[size]?.selectGST || '',
//         sellingprice: selectedSizes[size]?.sellingprice || '',
//         count:  0
//       }
//     };
//     setSelectedSizes(updatedSelectedSizes);
//   };

//   const handleSelectChange = (size: string, value: string) => {
//     const updatedSelectedSizes = {
//       ...selectedSizes,
//       [size]: {
//         mrp: selectedSizes[size]?.mrp || '',
//         selectGST: value,
//         sellingprice: selectedSizes[size]?.sellingprice || '',
//         count:  0
//       }
//     };
//     setSelectedSizes(updatedSelectedSizes);
//   };

//   const handleAdditionalInputChange = (size: string, value: string) => {
//     const updatedSelectedSizes = {
//       ...selectedSizes,
//       [size]: {
//         mrp: selectedSizes[size]?.mrp || '',
//         selectGST: selectedSizes[size]?.selectGST || '',
//         sellingprice: value,
//         count:  0
//       }
//     };
//     setSelectedSizes(updatedSelectedSizes);
//   };

//   const handleSubmit = () => {
//     const updatedFormData = { ...formData, selectedSizes };
//     localStorage.setItem('formData', JSON.stringify(updatedFormData));
//     console.log('Form data submitted:', updatedFormData);
//   };

//   return (
//     <div>
//       <Table>
//         <TableHead className="bgSoftPeach">
//           <TableRow>
//             <TableCell>Size</TableCell>
//             <TableCell>MRP</TableCell>
//             <TableCell>Additional Data</TableCell>
//             <TableCell>GST</TableCell>
//           </TableRow>
//         </TableHead>
//         <TableBody>
//           {Object.keys(selectedSizes).map((size) => (
//             <TableRow key={size}>
//               <TableCell>{size}</TableCell>
//               <TableCell>
//                 <TextField
//                   type="text"
//                   value={selectedSizes[size]?.mrp || ''}
//                   onChange={(e) => handleInputChange(size, e.target.value)}
//                   placeholder="Enter data"
//                 />
//               </TableCell>
//               <TableCell>
//                 <TextField
//                   type="text"
//                   value={selectedSizes[size]?.sellingprice || ''}
//                   onChange={(e) => handleAdditionalInputChange(size, e.target.value)}
//                   placeholder="Additional data"
//                 />
//               </TableCell>
//               <TableCell>
//                 <Select
//                   value={selectedSizes[size]?.selectGST || ''}
//                   onChange={(e) => handleSelectChange(size, e.target.value as string)}
//                   displayEmpty
//                 >
//                   <MenuItem value="" disabled>
//                     Select an option
//                   </MenuItem>
//                   <MenuItem value="option1">Option 1</MenuItem>
//                   <MenuItem value="option2">Option 2</MenuItem>
//                   <MenuItem value="option3">Option 3</MenuItem>
//                 </Select>
//               </TableCell>
//             </TableRow>
//           ))}
//         </TableBody>
//       </Table>
//       <MSButton
//         onClick={handleSubmit}
//         text="Next"
//         className="bgPurple rounded-full mt-3"
//         type="submit"
//         size="medium"
//       />
//     </div>

//   );
// };

// export default PriceControl;

// import React, { useEffect, useState } from 'react';
// import { MSButton } from '@/components/Shared/button/page';
// import { Table, TableBody, TableCell, TableHead, TableRow, TextField, Select, MenuItem } from '@mui/material';

// interface SelectedSizes {
//   [key: string]: {
//     mrp: string;
//     selectGST: string;
//     sellingprice: string;
//     count: number;
//   };
// }

// interface PriceControlProps {
//   formData: {
//     MRP: string;
//     sellingPrice: string;
//     GST: string;
//   };
// }

// const PriceControl: React.FC = () => {
//   const [selectedSizes, setSelectedSizes] = useState<SelectedSizes>({});
//   const [formData, setFormData] = useState<{ selectedSizes: SelectedSizes }>({ selectedSizes: {} });

//   useEffect(() => {
//     const existingFormData = JSON.parse(localStorage.getItem('formData') || '{}');
//     setFormData(existingFormData);
//     setSelectedSizes(existingFormData.selectedSizes || {});
//   }, []);

//   const handleInputChange = (size: string, value: string) => {
//     const updatedSelectedSizes = {
//       ...selectedSizes,
//       [size]: {
//         mrp: value, // Replace with MRP
//         selectGST: selectedSizes[size]?.selectGST || '',
//         sellingprice: selectedSizes[size]?.sellingprice || '',
//         count:  0
//       }
//     };
//     setSelectedSizes(updatedSelectedSizes);
//   };

//   const handleSelectChange = (size: string, value: string) => {
//     const updatedSelectedSizes = {
//       ...selectedSizes,
//       [size]: {
//         mrp: selectedSizes[size]?.mrp || '', // Replace with MRP
//         selectGST: value, // Replace with GST
//         sellingprice: selectedSizes[size]?.sellingprice || '', // Replace with sellingPrice
//         count:  0
//       }
//     };
//     setSelectedSizes(updatedSelectedSizes);
//   };

//   const handleAdditionalInputChange = (size: string, value: string) => {
//     const updatedSelectedSizes = {
//       ...selectedSizes,
//       [size]: {
//         mrp: selectedSizes[size]?.mrp || '', // Replace with MRP
//         selectGST: selectedSizes[size]?.selectGST || '', // Replace with GST
//         sellingprice: value, // Replace with sellingPrice
//         count:  0
//       }
//     };
//     setSelectedSizes(updatedSelectedSizes);
//   };

//   const handleSubmit = () => {
//     const updatedFormData = { ...formData, selectedSizes };
//     localStorage.setItem('formData', JSON.stringify(updatedFormData));
//     console.log('Form data submitted:', updatedFormData);
//   };

//   return (
//     <div>
//       <Table>
//         <TableHead className="bgSoftPeach">
//           <TableRow>
//             <TableCell>Size</TableCell>
//             <TableCell>MRP</TableCell>
//             <TableCell>Additional Data</TableCell>
//             <TableCell>GST</TableCell>
//           </TableRow>
//         </TableHead>
//         <TableBody>
//           {Object.keys(selectedSizes).map((size) => (
//             <TableRow key={size}>
//               <TableCell>{size}</TableCell>
//               <TableCell>
//                 <TextField
//                   type="text"
//                   value={selectedSizes[size]?.mrp || ''}
//                   onChange={(e) => handleInputChange(size, e.target.value)}
//                   placeholder="Enter data"
//                 />
//               </TableCell>
//               <TableCell>
//                 <TextField
//                   type="text"
//                   value={selectedSizes[size]?.sellingprice || ''}
//                   onChange={(e) => handleAdditionalInputChange(size, e.target.value)}
//                   placeholder="Additional data"
//                 />
//               </TableCell>
//               <TableCell>
//                 <Select
//                   value={selectedSizes[size]?.selectGST || ''}
//                   onChange={(e) => handleSelectChange(size, e.target.value as string)}
//                   displayEmpty
//                 >
//                   <MenuItem value="" disabled>
//                     Select an option
//                   </MenuItem>
//                   <MenuItem value="option1">Option 1</MenuItem>
//                   <MenuItem value="option2">Option 2</MenuItem>
//                   <MenuItem value="option3">Option 3</MenuItem>
//                 </Select>
//               </TableCell>
//             </TableRow>
//           ))}
//         </TableBody>
//       </Table>
//       <MSButton
//         onClick={handleSubmit}
//         text="Next"
//         className="bgPurple rounded-full mt-3"
//         type="submit"
//         size="medium"
//       />
//     </div>
//   );
// };

// export default PriceControl;



// import { useState, useEffect, ChangeEvent } from "react";
// import { TextField, FormControl, Select, MenuItem, InputLabel, Button, TableCell, TableHead, TableRow, Table } from "@mui/material";
// import { SelectChangeEvent } from "@mui/material/Select";

// interface SizeFormData {
//   MRP: string;
//   GST: string;
// }

// const PriceControl: React.FC = () => {
//   const [formData, setFormData] = useState({
//     selectedSizes: {} as Record<string, SizeFormData>,
//     MRP: "",
//     sellingPrice: "",
//     GST: "",
//   });

//   const [errors, setErrors] = useState({
//     MRP: null,
//     sellingPrice: null,
//     GST: null,
//   });

//   useEffect(() => {
//     const existingFormData = JSON.parse(localStorage.getItem("formData") || "{}");
//     setFormData(existingFormData);
//   }, []);

//   const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>, size: string) => {
//     const { name, value } = e.target as HTMLInputElement; // Type assertion to HTMLInputElement
//     setFormData((prevFormData) => ({
//       ...prevFormData,
//       selectedSizes: {
//         ...prevFormData.selectedSizes,
//         [size]: {
//           ...prevFormData.selectedSizes[size],
//           [name]: value,
//         },
//       },
//     }));
//     setErrors((prevErrors) => ({
//       ...prevErrors,
//       [name]: null,
//     }));
//   };


//   const handleSelectChange = (e: SelectChangeEvent<string>, size: string) => {
//     const value = e.target.value;
//     setFormData((prevFormData) => ({
//       ...prevFormData,
//       selectedSizes: {
//         ...prevFormData.selectedSizes,
//         [size]: {
//           ...prevFormData.selectedSizes[size],
//           GST: value,
//         },
//       },
//     }));
//     setErrors((prevErrors) => ({
//       ...prevErrors,
//       GST: null,
//     }));
//   };

//   const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
//     e.preventDefault();
//     console.log("Form submitted successfully:", formData);
//   };
//   <Table>
//   <TableHead className="bgSoftPeach">
//     <TableRow>
//       <TableCell>Size</TableCell>
//       <TableCell>MRP</TableCell>
//       <TableCell>Additional Data</TableCell>
//       <TableCell>GST</TableCell>
//     </TableRow>
//   </TableHead>
// </Table>
//   return (
//     <div className="my-8">
//       <form onSubmit={handleSubmit}>
       

//         {Object.keys(formData.selectedSizes).map((size) => (
//           <div key={size} className="grid grid-cols-3 gap-4">
//             <p>{size}</p>
//             <TextField
//               required
//               label={`MRP for `}
//               variant="outlined"
//               className="w-full mx-2"
//               onChange={(e) => handleInputChange(e, "common")}
//               value={formData.MRP}
//               name="MRP"
//               error={!!errors.MRP}
//               helperText={errors.MRP}
//             />
//             <TextField
//               required
//               label={`MRP for `}
//               variant="outlined"
//               className="w-full mx-2"
//               onChange={(e) => handleInputChange(e, "common")}
//               value={formData.GST}
//               name="GST"
//               error={!!errors.GST}
//               helperText={errors.GST}
//             />
//             <TextField
//               required
//               label="Selling Price"
//               variant="outlined"
//               className="w-full mx-2 mt-4"
//               onChange={(e) => handleInputChange(e, "common")}
//               value={formData.sellingPrice}
//               name="sellingPrice"
//               error={!!errors.sellingPrice}
//               helperText={errors.sellingPrice}
//             />
//           </div>
//         ))}
//         <Button type="submit" variant="contained" color="primary" className="mt-4">
//           Submit
//         </Button>
//       </form>
//     </div>
//   );
// };

// export default PriceControl;

import { useState, useEffect, ChangeEvent } from "react";
import { TextField, FormControl, Select, MenuItem, InputLabel, Button, TableCell, TableHead, TableRow, Table } from "@mui/material";
import { SelectChangeEvent } from "@mui/material/Select";

interface SizeFormData {
  MRP: string;
  GST: string;
}

const PriceControl: React.FC = () => {
  const [formData, setFormData] = useState({
    selectedSizes: {} as Record<string, SizeFormData>,
    MRP: "",
    sellingPrice: "",
    GST: "",
  });

  const [errors, setErrors] = useState({
    MRP: null,
    sellingPrice: null,
    GST: null,
  });

  useEffect(() => {
    const existingFormData = JSON.parse(localStorage.getItem("formData") || "{}");
    setFormData(existingFormData);
  }, []);

  const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>, size: string) => {
    const { name, value } = e.target as HTMLInputElement; // Type assertion to HTMLInputElement
    setFormData((prevFormData) => ({
      ...prevFormData,
      selectedSizes: {
        ...prevFormData.selectedSizes,
        [size]: {
          ...prevFormData.selectedSizes[size],
          [name]: value,
        },
      },
    }));
    setErrors((prevErrors) => ({
      ...prevErrors,
      [name]: null,
    }));
  };


  const handleSelectChange = (e: SelectChangeEvent<string>, size: string) => {
    const value = e.target.value;
    setFormData((prevFormData) => ({
      ...prevFormData,
      selectedSizes: {
        ...prevFormData.selectedSizes,
        [size]: {
          ...prevFormData.selectedSizes[size],
          GST: value,
        },
      },
    }));
    setErrors((prevErrors) => ({
      ...prevErrors,
      GST: null,
    }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log("Form submitted successfully:", formData);
  };
  return (
    <div className="my-8">
      <form onSubmit={handleSubmit}>
       

        {Object.keys(formData.selectedSizes).map((size) => (
          <div key={size} className="grid grid-cols-3 gap-4">
            <p>{size}</p>
            <TextField
              required
              label={`MRP for `}
              variant="outlined"
              className="w-full mx-2"
              onChange={(e) => handleInputChange(e, "common")}
              value={formData.MRP}
              name="MRP"
              error={!!errors.MRP}
              helperText={errors.MRP}
            />
            <TextField
              required
              label={`MRP for `}
              variant="outlined"
              className="w-full mx-2"
              onChange={(e) => handleInputChange(e, "common")}
              value={formData.GST}
              name="GST"
              error={!!errors.GST}
              helperText={errors.GST}
            />
            <TextField
              required
              label="Selling Price"
              variant="outlined"
              className="w-full mx-2 mt-4"
              onChange={(e) => handleInputChange(e, "common")}
              value={formData.sellingPrice}
              name="sellingPrice"
              error={!!errors.sellingPrice}
              helperText={errors.sellingPrice}
            />
          </div>
        ))}
        <Button type="submit" variant="contained" color="primary" className="mt-4">
          Submit
        </Button>
      </form>
    </div>
  );
};

export default PriceControl;