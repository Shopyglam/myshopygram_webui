'use client';
import TextField from "@mui/material/TextField";
import { ChangeEvent } from "react";

interface TextareasData {
  label?: string;
  rows?: number;
  multiline?: boolean;
  className?: string;
  placeholder?: string;
  onChange?: (event: ChangeEvent<HTMLInputElement>) => void;
}

export default function Textareas({
  label = "text",
  multiline = true,
  rows = 1,
  className = '',
  placeholder = 'Type here...',
  onChange,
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
      />
    </>
  );
}
