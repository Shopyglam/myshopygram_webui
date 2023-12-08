import React from 'react';
import TextField from '@mui/material/TextField';
import styles from '../../component/input/style.module.css';
import InputAdornment from '@mui/material/InputAdornment';

interface DynamicInputProps {
  text?: string;
  variant?: 'text' | 'outlined' | 'contained';
  size?: 'small' | 'medium' | 'large';
  className?: string;
  placeholder?: string;
  type?: string;
  InputProps?: {};
  label?:string;
  required?: boolean;
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
  onKeyDown?: (e: React.KeyboardEvent<HTMLInputElement>) => void; // Update the type
  value?:string
  readonly?:boolean,
  icon?:React.ReactNode
}

export default function Inputs({
  className = '',
  label = 'name',
  placeholder = 'name',
  type = 'text',
  InputProps = {},
  onChange = () => {},
  onKeyDown = () => {}, // Use the correct type here
  value, 
  readonly,
  icon
}: DynamicInputProps) {
  return (
    <TextField
      className={className}
      type={type}
      InputProps={{ ...InputProps,className:styles.textFieldStyles,readOnly:readonly, startAdornment: (
        <InputAdornment position="start">
          {icon}
        </InputAdornment>
      ),}}
      placeholder={placeholder}
      onChange={onChange}
      onKeyDown={onKeyDown} // Pass the onKeyDown prop
      label={label}
      value={value}
    />
  );
}
