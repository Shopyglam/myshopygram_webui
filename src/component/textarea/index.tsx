import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
export default function Textareas() {
  return (
      <>
        <TextField
          id="outlined-multiline-static"
          label="Messege"
          multiline
          rows={3}
        />
      </>
  );
}
