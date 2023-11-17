import TextField from "@mui/material/TextField";
import { TextFieldVariants } from "@mui/material/TextField";
import { ChangeEvent } from "react";
import '../../pages/sample.module.scss'

interface DynamicInputProps {
  text?: string;
  variant?: "text" | "outlined" | "contained";
  size?: "small" | "medium" | "large";
  className?: string;
  placeholder?: string;
  type?: string;
  InputProps?: {};
  onChange?: (event: ChangeEvent<HTMLInputElement>) => void;
}
export default function Inputs({
  className = "",
  placeholder = "name",
  type = "text",
  InputProps = {},
  onChange = () => {},
}: DynamicInputProps) {
  const textFieldStyle = {
    borderRadius: "50px",
    height: "50px",
  };
  return (
    <TextField
      className={className}
      type={type}
      InputProps={{ ...InputProps, style: textFieldStyle }}
      placeholder={placeholder}
      onChange={onChange}
    />
  );
}
