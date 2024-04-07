// components/CategoryPicker.tsx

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

const CategoryPicker: React.FC<CategoryPickerProps> = ({ open, onClose, onSelect }) => {
  const [showFirstAutocomplete, setShowFirstAutocomplete] = useState<boolean>(true);
  const [showSecondAutocomplete, setShowSecondAutocomplete] = useState<boolean>(true);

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
            freeSolo
            options={['Option 1', 'Option 2', 'Option 3']}
            renderInput={(params) => (
              <TextField {...params} label="First Autocomplete" onClick={handleFirstAutocompleteClick} />
            )}
            onChange={(event, value) => {
              if (value) {
                onSelect(value);
              }
            }}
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
