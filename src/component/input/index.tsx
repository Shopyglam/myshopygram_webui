import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";


interface DynamicInputProps {
  text?: string;
  // onClick?: () => void;
  variant?: 'text' | 'outlined' | 'contained';
  size?: 'small' | 'medium' | 'large';
  className?:string;
  placeholder?:string;
  type?:string;
  InputProps?:string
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
