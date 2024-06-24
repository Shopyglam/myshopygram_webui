import React, { useState, useEffect } from 'react';
import { Autocomplete, Table, TableBody, TableCell, TableContainer, TableRow, TextField, Checkbox, FormControlLabel, Paper, Button, DialogContentText, DialogContent, Dialog } from '@mui/material';
import { gql, useQuery } from '@apollo/client';
import { GET_COLORS } from '@/graphql/queries/color';
import  client  from '@/appolloClient';

interface ColorProps {
  formData: any;
  setFormData: React.Dispatch<React.SetStateAction<any>>;
  disabled: boolean;
}

interface Color {
  id: number;
  name: string;
  colorCode: string;
}

const Color: React.FC<ColorProps> = ({ formData, setFormData, disabled }) => {
  const [selectedByCheckbox, setSelectedByCheckbox] = useState<string | null>(null);
  const [selectedByAutocomplete, setSelectedByAutocomplete] = useState<Color | null>(null);
  const [open, setOpen] = useState(false);

  const { loading, error, data } = useQuery(GET_COLORS, { client });

  useEffect(() => {
    const storedFormData = localStorage.getItem("formData");
    if (storedFormData) {
      try {
        const parsedFormData = JSON.parse(storedFormData);
        setFormData(parsedFormData);
        setSelectedByCheckbox(parsedFormData.selectedColor || null);
        setSelectedByAutocomplete({
          id: parsedFormData.selectedColorId,
          name: parsedFormData.selectedColor,
          colorCode: parsedFormData.selectedColorCode
        } || null);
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

  const handleAutocompleteChange = (event: React.SyntheticEvent, value: Color | null) => {
    setSelectedByAutocomplete(value);
    if (value) {
      const updatedFormData = {
        ...formData,
        selectedColor: value.name,
        selectedColorCode: value.colorCode,
        selectedColorId: value.id
      };
      setFormData(updatedFormData);
      localStorage.setItem("color", JSON.stringify(updatedFormData));
    }
  };

  const handleCheckboxChange = (color: Color) => {
    setSelectedByCheckbox(color.name);
    const updatedFormData = {
      ...formData,
      selectedColor: color.name,
      selectedColorCode: color.colorCode,
      selectedColorId: color.id
    };
    setFormData(updatedFormData);
    localStorage.setItem("formData", JSON.stringify(updatedFormData));
    window.location.href = "/seller/add-product/variants";
  };

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  return (
    <div>
      <Button variant="outlined" onClick={handleClickOpen} className='h-1/2 p-6 max-w-20 ml-6 border-dashed border-2' disabled={disabled}>
        Add Color
      </Button>
      <Dialog open={open} onClose={handleClose} aria-labelledby="alert-dialog-title" aria-describedby="alert-dialog-description">
        <DialogContent>
          <DialogContentText id="alert-dialog-description" className='w-80'>
            <Autocomplete
              options={data.colors}
              getOptionLabel={(option: Color) => option.name}
              renderInput={(params) => <TextField {...params} label="Choose item" />}
              onChange={handleAutocompleteChange}
              value={selectedByAutocomplete}
              disabled={disabled}
            />
            <TableContainer component={Paper}>
              <Table>
                <TableBody>
                  {data.colors.map((option: Color) => (
                    <TableRow key={option.id}>
                      <TableCell padding="checkbox">
                        <FormControlLabel
                          control={
                            <Checkbox
                              style={{ color: option.colorCode }}
                              checked={selectedByCheckbox === option.name}
                              onChange={() => handleCheckboxChange(option)}
                              disabled={disabled}
                            />
                          }
                          label=""
                        />
                      </TableCell>
                      <TableCell style={{ color: option.colorCode }}>{option.name}</TableCell>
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
