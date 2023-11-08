import TextField from "@mui/material/TextField";
import { TextFieldVariants } from "@mui/material/TextField";

interface DynamicInputProps {
  text?: string;
  variant?: TextFieldVariants;
  size?: 'small' | 'medium';
  className?: string;
  placeholder?: string;
  type?: string;
  InputProps?: any;
  onChange?: () => void;
}
export default function Inputs(props:DynamicInputProps) {
  
  return (
    <TextField
        size={props.size}
        className={props.className}
        label={props.text}
        variant={props.variant}
        type={props.type}
        InputProps={props.InputProps}
        placeholder={props.placeholder}
        onChange={props.onChange}
      />
  );
}