import React, { useState, useEffect } from 'react';
import { Autocomplete, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TextField, Checkbox, FormControlLabel, Paper, Button, DialogContentText, DialogContent, Dialog } from '@mui/material';

interface ColorProps {
  formData: any;
  setFormData: React.Dispatch<React.SetStateAction<any>>;
}
interface Data {
    id: number;
    name: string;
}
const initialData: Data[] = [
    { id: 1, name: 'White' },
    { id: 2, name: 'Black' },
    { id: 3, name: 'Orange' },
    { id: 4, name: 'Maroon' },
    { id: 5, name: 'Coral' },
    { id: 6, name: 'Red' },
    { id: 7, name: 'Yellow' },
    { id: 8, name: 'Lime green' },
    { id: 9, name: 'Sky blue' },
    { id: 10, name: 'Crimson Aqua' },
    { id: 11, name: 'Grey' },
    { id: 12, name: 'Purple' },
    { id: 13, name: 'Mustard Peach' },
    { id: 14, name: 'Violet' },
    { id: 15, name: 'Saffron' },
    { id: 16, name: 'Pink' },
    { id: 17, name: 'Tan' },
    { id: 18, name: 'Teal' },
    { id: 19, name: 'Navy Blue' },
    { id: 20, name: 'Turquoise' },
    { id: 21, name: 'Lavender' },
    { id: 22, name: 'Beige' },
    { id: 23, name: 'Lemon yellow' },
    { id: 24, name: 'Grape vine' },
    { id: 25, name: 'Indigo' },
    { id: 26, name: 'Fuchsia' },
    { id: 27, name: 'Amber' },
    { id: 28, name: 'Sea green' },
    { id: 29, name: 'Dark green' },
    { id: 30, name: 'Burgundy' },
];
const Color: React.FC<ColorProps> = ({ formData, setFormData }) => {
  const [selectedByCheckbox, setSelectedByCheckbox] = useState<string | null>(null);
  const [selectedByAutocomplete, setSelectedByAutocomplete] = useState<any>(null);
  const [options, setOptions] = useState<any[]>(initialData);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    // Retrieve stored form data and initialize state
    const storedFormData = localStorage.getItem("formData");
    if (storedFormData) {
      try {
        const parsedFormData = JSON.parse(storedFormData);
        setFormData(parsedFormData);
        setSelectedByCheckbox(parsedFormData.selectedColor || null);
      } catch (error) {
        console.error("Error parsing JSON from localStorage:", error);
      }
    }
  }, []);

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleAutocompleteChange = (event: React.SyntheticEvent, value: any) => {
    setSelectedByAutocomplete(value);
    if (value) {
      setSelectedByCheckbox(value.name);
      const updatedFormData = { ...formData, selectedColor: value.name };
      setFormData(updatedFormData);
      localStorage.setItem("formData", JSON.stringify(updatedFormData));
    }
  };

  const handleCheckboxChange = (name: string) => {
    setSelectedByCheckbox(name);
    const updatedFormData = { ...formData, selectedColor: name };
    setFormData(updatedFormData);
    localStorage.setItem("formData", JSON.stringify(updatedFormData));
    window.location.href = "/seller/add-product/variants";  };

  return (
    <div>
      <Button variant="outlined" onClick={handleClickOpen} className='mt-5'>
        Color
      </Button>
      <Dialog
        open={open}
        onClose={handleClose}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <DialogContent>
          <DialogContentText id="alert-dialog-description" className='w-80'>
            <Autocomplete
              options={options}
              getOptionLabel={(option) => option.name}
              renderInput={(params) => <TextField {...params} label="Choose item" />}
              onChange={handleAutocompleteChange}
              value={selectedByAutocomplete}
            />
            <TableContainer component={Paper}>
              <Table>
                <TableBody>
                  {options.map((option) => (
                    <TableRow key={option.id}>
                      <TableCell padding="checkbox">
                        <FormControlLabel
                          control={
                            <Checkbox
                              checked={selectedByCheckbox === option.name}
                              onChange={() => handleCheckboxChange(option.name)}
                            />
                          }
                          label=""
                        />
                      </TableCell>
                      <TableCell>{option.name}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </DialogContentText>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Color;
