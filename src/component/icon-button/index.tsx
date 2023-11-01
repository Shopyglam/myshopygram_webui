"use client";
import IconButton from "@mui/material/IconButton";
import Stack from "@mui/material/Stack";
import DeleteIcon from "@mui/icons-material/Delete";
export default function IconButtons(props: any) {
    return (
      <IconButton aria-label={props.ariaLabel}>
        {props.icons}
      </IconButton>
  );
}
