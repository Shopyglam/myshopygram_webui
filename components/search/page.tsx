'use client';
import SearchIcon from "@mui/icons-material/Search";
import React, { useState } from "react";
import TextField from "@mui/material/TextField";
import { InputAdornment } from "@mui/material";
import styles from '../input/style.module.css'

interface DynamicCardProps {
  text?: string;
  onChange?: () => void;
  color?: "inherit" | "primary" | "secondary";
  size?: "small" | "medium" | "large";
  className?: string;
  position?: "start" | 'end';
}
export default function Searchs ({ text = '', onChange = () => {}, position='start', className = '', size='small' }: DynamicCardProps) {
  return (
    <>
      <TextField
        placeholder={text}
        onChange={onChange}
        InputProps={{
        endAdornment: (
            <InputAdornment position={position}>
              <SearchIcon />
            </InputAdornment>
          ),
          className: styles.searchTextField
        }}
        className={className}
      />
    </>
  );
}