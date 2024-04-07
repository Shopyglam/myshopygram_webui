import React, { useState } from 'react';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Autocomplete from '@mui/material/Autocomplete';

interface CategoryPickerProps {
  open: boolean;
  onClose: () => void;
  onSelect: (category: string) => void; // Callback function to handle category selection
}
interface Option {
  label: string;
  path: string;
}
const CategoryPicker: React.FC<CategoryPickerProps> = ({ open, onClose, onSelect }) => {
  const [value, setValue] = useState<Option | null>(null);
  const [showFirstAutocomplete, setShowFirstAutocomplete] = useState<boolean>(true);
  const [showSecondAutocomplete, setShowSecondAutocomplete] = useState<boolean>(true);
  const [inputValue, setInputValue] = useState('');

  const options: Option[] = [
    { label: 'Towel, Bathrobes & Showercaps', path: 'Kids & Toys > Accessories > Unisex > Towel, Bathrobes & Showercaps' },
    { label: 'Shower Curtains', path: 'Home & Kitchen > Curtains > Shower Curtains > Shower Curtains' },
    { label: 'Kitchen Towels', path: 'Home & Kitchen > Kitchen > Kitchen Towels' },
    { label: 'Bath Towels', path: 'Bathroom > Towels > Bath Towels' }
  ];

  const handleFirstAutocompleteClick = () => {
    setShowSecondAutocomplete(false);
  };

  const handleSecondAutocompleteClick = () => {
    setShowFirstAutocomplete(false);
  };

  const handleFirstAutocompleteClose = () => {
    setShowSecondAutocomplete(true);
  };

  const handleSecondAutocompleteClose = () => {
    setShowFirstAutocomplete(true);
  };

  return (
    <Dialog open={open} onClose={onClose}>
      <DialogTitle>Select Category</DialogTitle>
      <DialogContent>
        {showFirstAutocomplete && (
          <Autocomplete
            value={value}
            onChange={(event: React.ChangeEvent<{}>, newValue: Option | null) => {
              setValue(newValue);
              if (newValue) {
                onSelect(newValue.path);
              }
            }}
            inputValue={inputValue}
            onInputChange={(event, newInputValue) => {
              setInputValue(newInputValue);
            }}
            options={options}
            getOptionLabel={(option) => option.path}
            renderInput={(params) => <TextField {...params} label="Search" variant="outlined" onClick={handleFirstAutocompleteClick} />}
            renderOption={(props, option) => (
              <li {...props}>
                {option.label}
                <small>{option.path}</small>
              </li>
            )}
            onClose={handleFirstAutocompleteClose}
          />
        )}
        {showSecondAutocomplete && (
          <Autocomplete
            freeSolo
            options={['Option A', 'Option B', 'Option C']}
            renderInput={(params) => (
              <TextField {...params} label="Second Autocomplete" onClick={handleSecondAutocompleteClick} />
            )}
            onChange={(event, value) => {
              if (value) {
                onSelect(value);
              }
            }}
            onClose={handleSecondAutocompleteClose}
          />
        )}
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose} color="primary">
          Cancel
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default CategoryPicker;
