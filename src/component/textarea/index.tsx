import Box from "@mui/material/Box";
import TextField from "@mui/material/TextField";
export default function Textareas(props: any) {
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
