"use client";
import IconButton from "@mui/material/IconButton";

interface DynamicIconButton {
  onClick?: () => void;
  size?: string
  ariaLabel?: string
  fontSize?: string
  iconName?: string
  icons?: string
  
}
export const  IconButtons = (props: DynamicIconButton)=> {
    return (
      <IconButton aria-label={props.ariaLabel}>
        {props.icons}
      </IconButton>
  );
}
