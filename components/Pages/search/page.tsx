'use client';
import SearchIcon from "@mui/icons-material/Search";
import React, { useState } from "react";
import TextField from "@mui/material/TextField";
import { InputAdornment } from "@mui/material";
import styles from './../../Shared/input/style.module.css'
import searchIcon from '../../../public/icons/Search Icon.svg'

interface DynamicCardProps {
  text?: string;
  onChange?: any;
  color?: "inherit" | "primary" | "secondary";
  size?: "small" | "medium" | "large";
  className?: string;
  position?: "start" | 'end';
  value?:string;
  onKeyDown:any
}
export default function Searchs ({ text = '', onChange = () => {}, position='start', className = '', size='small',value='',onKeyDown = () => {}}: DynamicCardProps) {
  return (
    <>
      <TextField
        placeholder={text}
        onChange={onChange}
        onKeyDown={onKeyDown}
        InputProps={{
        endAdornment: (
            <InputAdornment position={position}>
             <img src={searchIcon.src} alt="" width="20px" height="20px"/>
            </InputAdornment>
          ),
          className: styles.textSearchInputStyles
        }}
        className={className}
      />
    </>
  );
}