import SearchIcon from "@mui/icons-material/Search";
import React, { useState } from "react";
import TextField from "@mui/material/TextField";
import { InputAdornment } from "@mui/material";
import styles from '../../component/input/style.module.css'

interface DynamicCardProps {
  text?: string;
  onChange?: () => void;
  color?: "inherit" | "primary" | "secondary";
  size?: "small" | "medium" | "large";
  className?: string;
  position?: "start";
}

export default function Searchs(props: any) {
  return (
    <>
      <TextField
        placeholder={props.text}
        onChange={props.onChange}
        InputProps={{
          startAdornment: (
            <InputAdornment position={props.position}>
              <SearchIcon />
            </InputAdornment>
          ),className:styles.textFieldStyles
        }}
        className={props.className}
        size={props.size}
      />
    </>
  );
}