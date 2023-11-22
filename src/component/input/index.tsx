import TextField from '@mui/material/TextField';
import styles from '../../component/input/style.module.css'
interface InputWithTextProps {
    type?: string;
    label?: string;
    value?: string;
    className?: string;
    required?: boolean;
    defaultValue?: string;
    onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
    validate?: boolean;
}

interface DynamicInputProps {
  text?: string;
  variant?: "text" | "outlined" | "contained";
  size?: "small" | "medium" | "large";
  className?: string;
  placeholder?: string;
  type?: string;
  InputProps?: {};
  label?:string;
  required?: boolean;
  onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
  readonly?:boolean
}
export default function Inputs({
  className = "",
  label="name",
  placeholder = "name",
  type = "text",
  InputProps = {},
  onChange = () => {},
  readonly,
}: DynamicInputProps) {
  return (
    <TextField
      className={className}
      type={type}
      InputProps={{ ...InputProps,className:styles.textFieldStyles,readOnly:readonly }}
      placeholder={placeholder}
      onChange={onChange}
      label={label}
    />
  );
}
