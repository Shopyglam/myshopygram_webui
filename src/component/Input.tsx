import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";

export default function Inputs(props:any) {
  const divStyle = {
    height: props.height,
    width: props.width,
    borderRadius:props.radius,
  };
  return (
    
    <Box
      component="form"
      noValidate
      autoComplete="off"
    >
      <TextField style={divStyle}
        id={props.id}
        className={props.className}
        label={props.label}
        variant={props.variant}
        type={props.type}
        InputProps={props.InputProps}
        placeholder={props.placeholder}
      />
    </Box>
  );
}
