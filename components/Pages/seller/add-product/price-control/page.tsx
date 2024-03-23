'use client'
import React, { useState, useEffect } from 'react';
import { Box, FormControl, InputLabel, MenuItem, Select } from '@mui/material';
import { SelectChangeEvent } from '@mui/material/Select';

const PriceControl: React.FC = () => {
  const [selectedOptions, setSelectedOptions] = useState<string[]>([]);
  const [formData, setFormData] = useState<{ [key: string]: string | number }>({});

  useEffect(() => {
    const existingFormData = JSON.parse(localStorage.getItem('formData') || '{}');
    const selectedSizesFromLocalStorage = existingFormData.selectedSizes || '';
    const selectedOptionsArray = selectedSizesFromLocalStorage.split(',').filter((option: string) => option.trim() !== '');

    setSelectedOptions(selectedOptionsArray);
    setFormData(existingFormData);
  }, []);

  const handleInputChange = (option: string, value: string) => {
    setFormData(prevFormData => ({
      ...prevFormData,
      [option]: value,
      [`${option}_GST`]: prevFormData[`${option}_GST`] || '',
    }));
  };

  const handleSelectChange = (event: SelectChangeEvent<string | number>, option: string) => {
    setFormData(prevFormData => ({
      ...prevFormData,
      [option]: event.target.value as string | number,
    }));
  };

  const handleSubmit = () => {
    localStorage.setItem('formData', JSON.stringify(formData));
    console.log('Form data saved:', formData);
  };

  return (
    <div>
      <h2 className="text-lg font-semibold">Enter Data for Selected Options</h2>
      <form onSubmit={handleSubmit}>
        {selectedOptions.map((option: string) => (
          <div key={option} className="mt-4">
            <h3 className="font-medium">{option}</h3>
            <input
              type="text"
              value={formData[option] || ''}
              onChange={e => handleInputChange(option, e.target.value)}
              placeholder={`Enter data for ${option}`}
              className="mt-2 p-2 border border-gray-300 rounded"
            />
            <Box mt={2}>
              <FormControl fullWidth>
                <InputLabel id={`select-label-${option}`}>GST *</InputLabel>
                <Select
                  labelId={`select-label-${option}`}
                  id={`select-${option}`}
                  value={formData[`${option}_GST`] || ''}
                  onChange={(event: SelectChangeEvent<string | number>) => handleSelectChange(event, `${option}_GST`)}
                  displayEmpty
                  inputProps={{ 'aria-label': 'Without label' }}
                >
                  <MenuItem disabled value="">
                  <p>Select GST</p>
                </MenuItem>
                  <MenuItem value={10}>Ten</MenuItem>
                  <MenuItem value={20}>Twenty</MenuItem>
                  <MenuItem value={30}>Thirty</MenuItem>
                </Select>
              </FormControl>
            </Box>
            <input
              type="text"
              value={formData[`${option}_additionalField`] || ''}
              onChange={e => handleInputChange(`${option}_additionalField`, e.target.value)}
              placeholder={`Enter additional data for ${option}`}
              className="mt-2 p-2 border border-gray-300 rounded"
            />
          </div>
        ))}
        <button type="submit" className="mt-6 bg-blue-500 text-white p-2 rounded">
          Submit
        </button>
      </form>
    </div>
  );
};

export default PriceControl;


// import { MSButton } from "@/components/Shared/button/page";
// import { Button, Table, TableBody, TableCell, TableHead, TableRow } from "@mui/material";

// export default function PriceControl() {
//   return (
//     <div className="max-w-2xl mx-auto p-6 bg-white rounded-lg shadow">
//       <h2 className="text-lg font-semibold">Price Control</h2>
//       <p className="text-sm text-gray-600">Color - Blue</p>
//       <div className="mt-4">
//         <Table>
//           <TableHead className="bgSoftPeach">
//             <TableRow>
//               <TableCell>Size</TableCell>
//               <TableCell>MRP</TableCell>
//               <TableCell>Selling Price</TableCell>
//               <TableCell>GST</TableCell>
//             </TableRow>
//           </TableHead>
//           <TableBody>
//             <TableRow>
//               <TableCell>1Y-2Y</TableCell>
//               <TableCell>500</TableCell>
//               <TableCell>350</TableCell>
//               <TableCell>GST 5%</TableCell>
//             </TableRow>
//             <TableRow>
//               <TableCell>2Y-3Y</TableCell>
//               <TableCell>500</TableCell>
//               <TableCell>350</TableCell>
//               <TableCell>GST 5%</TableCell>
//             </TableRow>
//             <TableRow>
//               <TableCell>18Y & Above</TableCell>
//               <TableCell>500</TableCell>
//               <TableCell>350</TableCell>
//               <TableCell>GST 5%</TableCell>
//             </TableRow>
//           </TableBody>
//         </Table>
//       </div>
//       <div className="mt-6 flex justify-end">
//         <MSButton text="Next" className="rounded-full w-1/2 bgPurple"/>
//       </div>
//     </div>
//   );
// }