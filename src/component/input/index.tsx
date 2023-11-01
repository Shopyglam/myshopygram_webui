import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";


interface DynamicInputProps  {
  text?: string;
  // onClick?: () => void;
  variant?: 'text' | 'outlined' | 'contained' | any;
  size?: 'small' | 'medium' | 'large' | any;
  className?:string;
  placeholder?:string;
  type?:string;
  InputProps?:any;
  onChange: () => void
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
      // <TextField
      //   id={props.id}
      //   className={props.className}
      //   label={props.label}
      //   variant={props.variant}
      //   type={props.type}
      //   InputProps={props.InputProps}
      //   placeholder={props.placeholder}
      // />
  );
}