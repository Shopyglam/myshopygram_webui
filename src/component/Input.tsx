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
  InputProps?:any
}
export default function Inputs <DynamicInputProps>({text='button' ,variant='medium',size='' , className='' , placeholder='name',type='text',InputProps={}}) {
  
  return (
    <TextField
        // size={size}
        className={className}
        label={text}
        // variant={variant}
        type={type}
        InputProps={InputProps}
        placeholder={placeholder}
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
