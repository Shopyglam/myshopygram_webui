import TextField from "@mui/material/TextField";
import { TextFieldVariants } from "@mui/material/TextField";
import { ChangeEvent } from "react";
import styles from'../../pages/sample.module.scss'

interface DynamicInputProps {
  text?: string;
  variant?: "text" | "outlined" | "contained";
  size?: "small" | "medium" | "large";
  className?: string;
  placeholder?: string;
  type?: string;
  InputProps?: {};
  label?:string;
  onChange?: (event: ChangeEvent<HTMLInputElement>) => void;
}
export default function Inputs({
  className = "",
  label="name",
  placeholder = "name",
  type = "text",
  InputProps = {},
  onChange = () => {},
}: DynamicInputProps) {
  return (
    <TextField
      className={className}
      type={type}
      InputProps={{ ...InputProps,className:styles.textFieldStyles }}
      placeholder={placeholder}
      onChange={onChange}
      label={label}
    />
  );
}
