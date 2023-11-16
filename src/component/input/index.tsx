// components/DynamicInput.tsx
import React from 'react';
import { TextField, Typography } from '@material-ui/core';

interface DynamicInputProps {
  name: string;
  label: string;
  value: string;
  error: string | undefined;
  onChange: (event: React.ChangeEvent<HTMLInputElement>) => void;
}

const Inputs: React.FC<DynamicInputProps> = ({ name, label, value, error, onChange }) => {
  return (
    <div style={{ marginBottom: '1rem' }}>
      <TextField
        fullWidth
        id={name}
        name={name}
        label={label}
        value={value}
        onChange={onChange}
        error={Boolean(error)}
        helperText={error}
      />
    </div>
  );
};

export default Inputs;
