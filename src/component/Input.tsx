import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";

export default function Inputs(props: any) {
  return (
    
    <Box
      component="form"
      sx={{
        "& > :not(style)": { m: 1, width: "100%" },
      }}
      noValidate
      autoComplete="off"
    >
      <TextField
        id="outlined-basic"
        className="m-auto mt-5 width"
        label={props.label}
        placeholder={props.placeholder}
        required
        variant="outlined"
      />
    </Box>
  );
}
