'use client';
import TextField from "@mui/material/TextField";
import { ChangeEvent } from "react";
import styles from '../../Shared/input/style.module.css'
import style from './style.module.css'

interface TextareasData {
  label?: string;
  rows?: number;
  multiline?: boolean;
  className?: string;
  placeholder?: string;
  onChange?: (event: ChangeEvent<HTMLInputElement>) => void;
  value?:any;
}

export default function Textareas({
  label = "text",
  multiline = true,
  rows = 1,
  className = '',
  placeholder = 'Type here...',
  onChange,
  value
}: TextareasData) {
  
  return (
    <>
      <TextField
        id="outlined-multiline-static"
        label={label}
        multiline={multiline}
        rows={rows}
        className={className}
        onChange={onChange}
        placeholder={placeholder}
        InputProps={{
          className: styles.textFieldDescStyles,
        }}
        value={value}
      />
    </>
  );
}
