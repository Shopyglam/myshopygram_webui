import TextField from "@mui/material/TextField";

interface DynamicTextFieldProps  {
  text?: string;
  onClick?: () => void;
  variant?: 'text' | 'outlined' | 'contained' | any;
  size?: 'small' | 'medium' | 'large' | any;
  className?:string;
  placeholder?:string;
  type?:string;
  InputProps?:any;
  onChange: () => void;
  id?:string;
  rows:string
}
export default function TextArea(props: DynamicTextFieldProps) {
  return (
      <>
        <TextField
          id={props.id}
          multiline
          rows={props.rows}
          size={props.size}
          className={props.className}
          label={props.text}
          variant={props.variant}
          type={props.type}
          InputProps={props.InputProps}
          placeholder={props.placeholder}
          onChange={props.onChange}
        />
      </>
  );
}
