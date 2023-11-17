// components/DynamicInput.tsx

import React from 'react';
import TextField from '@mui/material/TextField';

interface DynamicInputProps {
  label: string;
  placeholder?: string;
  value: string;
  onChange: (value: string) => void;
}

const Input: React.FC<DynamicInputProps> = ({
  label,
  placeholder,
  value,
  onChange,
}) => {
  return (
    <TextField
      label={label}
      placeholder={placeholder}
      variant="outlined"
      fullWidth
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  );
};

export default Input;


