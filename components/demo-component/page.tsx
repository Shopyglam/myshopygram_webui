import React from 'react';
import { TextField } from '@mui/material';
interface Effects {
  isDisabled?: boolean;
  placeholder?: string;
}

interface DynamicInputProps extends Effects {
  label?: string;
  name?: string;
  value?: string;
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

const Inputs: React.FC<DynamicInputProps> = ({
  label = 'Label',
  name,
  value,
  onChange,
  isDisabled,
  placeholder,
}) => {
  return (
    <TextField
      label={label}
      name={name}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      disabled={isDisabled}
    
    />
  );
};

export default Inputs;