// // components/DynamicInput.tsx

// import React from 'react';
// import TextField from '@mui/material/TextField';

// interface DynamicInputProps {
//   label: string;
//   placeholder?: string;
//   value: string;
//   onChange: (value: string) => void;
// }

// const Input: React.FC<DynamicInputProps> = ({
//   label,
//   placeholder,
//   value,
//   onChange,
// }) => {
//   return (
//     <TextField
//       label={label}
//       placeholder={placeholder}
//       variant="outlined"
//       fullWidth
//       value={value}
//       onChange={(e) => onChange(e.target.value)}
//     />
//   );
// };

// export default Input;
// DynamicInput.tsx

import React from 'react';
import TextField from '@mui/material/TextField';

interface DynamicInputProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  type?: string;
}

const DynamicInput: React.FC<DynamicInputProps> = ({ label, value, onChange, type = 'text' }) => {
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    onChange(event.target.value);
  };

  return (
    <TextField
      label={label}
      type={type}
      value={value}
      onChange={handleChange}
      variant="outlined"
      fullWidth
      margin="normal"
    />
  );
};

export default DynamicInput;

