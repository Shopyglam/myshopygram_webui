import TextField from "@mui/material/TextField";
import { TextFieldVariants } from "@mui/material/TextField";


interface DynamicInputProps {
  text?: string;
  variant?: 'text' | 'outlined' | 'contained';
  size?: 'small' | 'medium' | 'large';
  className?:string;
  placeholder?:string;
  type?:string;
  InputProps?:{}
}
export default function Inputs <DynamicInputProps>({text='button' ,variant='medium',size='' , className='' , placeholder='name',type='text',InputProps={}}) {
  
  return (
    <TextField
        className={className}
        // label={text}
        type={type}
        InputProps={InputProps}
        placeholder={placeholder}
      />
  );
}