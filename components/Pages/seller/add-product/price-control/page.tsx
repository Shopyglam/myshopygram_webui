'use client'
import { MSButton } from '@/components/Shared/button/page';
import { Table, TableBody, TableCell, TableHead, TableRow, TextField, Select, MenuItem } from '@mui/material';
import { useEffect, useState } from 'react';

interface SelectedSizes {
  [key: string]: {
    inputData1: string;
    selectGST: string;
    inputData2: string;
  };
}

const PriceControl: React.FC = () => {
  const [selectedSizes, setSelectedSizes] = useState<SelectedSizes>({});
  const [formData, setFormData] = useState<{ selectedSizes: SelectedSizes }>({ selectedSizes: {} });

  useEffect(() => {
    const existingFormData = JSON.parse(localStorage.getItem('formData') || '{}');
    setFormData(existingFormData);
    setSelectedSizes(existingFormData.selectedSizes || {});
  }, []);

  const handleInputChange = (size: string, value: string) => {
    const updatedSelectedSizes = {
      ...selectedSizes,
      [size]: {
        inputData1: value,
        selectGST: selectedSizes[size]?.selectGST || '',
        inputData2: selectedSizes[size]?.inputData2 || ''
      }
    };
    setSelectedSizes(updatedSelectedSizes);
  };

  const handleSelectChange = (size: string, value: string) => {
    const updatedSelectedSizes = {
      ...selectedSizes,
      [size]: {
        inputData1: selectedSizes[size]?.inputData1 || '',
        selectGST: value,
        inputData2: selectedSizes[size]?.inputData2 || ''
      }
    };
    setSelectedSizes(updatedSelectedSizes);
  };

  const handleAdditionalInputChange = (size: string, value: string) => {
    const updatedSelectedSizes = {
      ...selectedSizes,
      [size]: {
        inputData1: selectedSizes[size]?.inputData1 || '',
        selectGST: selectedSizes[size]?.selectGST || '',
        inputData2: value
      }
    };
    setSelectedSizes(updatedSelectedSizes);
  };

  const handleSubmit = () => {
    const updatedFormData = { ...formData, selectedSizes };
    localStorage.setItem('formData', JSON.stringify(updatedFormData));
    console.log('Form data submitted:', updatedFormData);
  };

  return (
    <div>
      <Table>
        <TableHead className="bgSoftPeach">
          <TableRow>
            <TableCell>Size</TableCell>
            <TableCell>MRP</TableCell>
            <TableCell>Additional Data</TableCell>
            <TableCell>GST</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {Object.keys(selectedSizes).map((size) => (
            <TableRow key={size}>
              <TableCell>{size}</TableCell>
              <TableCell>
                <TextField
                  type="text"
                  value={selectedSizes[size]?.inputData1 || ''}
                  onChange={(e) => handleInputChange(size, e.target.value)}
                  placeholder="Enter data"
                />
              </TableCell>
              <TableCell>
                <TextField
                  type="text"
                  value={selectedSizes[size]?.inputData2 || ''}
                  onChange={(e) => handleAdditionalInputChange(size, e.target.value)}
                  placeholder="Additional data"
                />
              </TableCell>
              <TableCell>
                <Select
                  value={selectedSizes[size]?.selectGST || ''}
                  onChange={(e) => handleSelectChange(size, e.target.value as string)}
                  displayEmpty
                >
                  <MenuItem value="" disabled>
                    Select an option
                  </MenuItem>
                  <MenuItem value="option1">Option 1</MenuItem>
                  <MenuItem value="option2">Option 2</MenuItem>
                  <MenuItem value="option3">Option 3</MenuItem>
                </Select>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <MSButton
        onClick={handleSubmit}
        text="Next"
        className="bgPurple rounded-full mt-3"
        type="submit"
        size="medium"
      />
    </div>

  );
};

export default PriceControl;

