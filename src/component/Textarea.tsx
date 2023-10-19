import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
export default function Textareas(props: any) {
  return (
    <Box
      component="form"
      sx={{
        "& .MuiTextField-root": { m: 1, width: "100%" },
      }}
      noValidate
      autoComplete="off"
    >
      <div>
        <TextField
          id="outlined-multiline-static"
          label="Messege"
          multiline
          rows={3}
        />
      </div>
    </Box>
  );
}
