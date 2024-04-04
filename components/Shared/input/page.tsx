'use client';
import React from 'react';
import TextField from '@mui/material/TextField';
import styles from './style.module.css';
import InputAdornment from '@mui/material/InputAdornment';

interface DynamicInputProps {
  text?: string;
  variant?: 'text' | 'outlined' | 'contained';
  size?: 'small' | 'medium' | 'large';
  className?: string;
  placeholder?: string;
  type?: string;
  InputProps?: {};
  label?: string;
  required?: boolean;
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
  onKeyDown?: (e: React.KeyboardEvent<HTMLInputElement>) => void; // Update the type
  value?: string
  readonly?: boolean,
  icon?: React.ReactNode,
  name?:string
  onBlur?:React.FocusEventHandler<HTMLInputElement | HTMLTextAreaElement>;
}

export default function Inputs({
  className = '',
  label = '',
  placeholder = 'Type here...',
  type = 'text',
  InputProps = {},
  onChange = () => { },
  onKeyDown = () => { },
  value,
  readonly,
  icon,
  name,
  onBlur= () => { }
}: DynamicInputProps) {
  return (
    <TextField
      className={className}
      type={type}
      InputProps={{
        ...InputProps, className: styles.textFieldStyles, readOnly: readonly, endAdornment: (
          <InputAdornment position="start">
            {icon}
          </InputAdornment>
        ),
      }}
      placeholder={placeholder}
      onChange={onChange}
      onKeyDown={onKeyDown}
      label={label}
      value={value}
      name={name}
      onBlur={onBlur}
    />
  );
}
