import React, { useState, useEffect } from 'react';
import { Autocomplete, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TextField, Checkbox, FormControlLabel, Paper, Button, DialogContentText, DialogContent, Dialog } from '@mui/material';
import { gql, useQuery } from '@apollo/client';
import { GET_COLORS } from '@/graphql/queries/color';
import  client  from '@/appolloClient';

interface ColorProps {
  formData: any;
  setFormData: React.Dispatch<React.SetStateAction<any>>;
}

interface Color {
  id: number;
  name: string;
}


const Color: React.FC<ColorProps> = ({ formData, setFormData }) => {
  const [selectedByCheckbox, setSelectedByCheckbox] = useState<string | null>(null);
  const [selectedByAutocomplete, setSelectedByAutocomplete] = useState<any>(null);
  const [open, setOpen] = useState(false);

  const { loading, error, data } = useQuery(GET_COLORS, { client: client });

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
    window.location.href = "/seller/add-product/variants";
  };

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  return (
    <div>
      <Button variant="outlined" onClick={handleClickOpen} className='mt-5'>
       Add Color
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
              options={data.colors}
              getOptionLabel={(option: Color) => option.name}
              renderInput={(params) => <TextField {...params} label="Choose item" />}
              onChange={handleAutocompleteChange}
              value={selectedByAutocomplete}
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
                              onChange={() => handleCheckboxChange(option.name)}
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
