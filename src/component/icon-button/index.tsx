import React from "react";
import IconButton from "@mui/material/IconButton";

interface DynamicIconButton {
  onClick?: () => void;
  size?: "small" | "medium" | "large"; 
  ariaLabel?: string;
  iconName?: React.ReactNode;    // Icon is Required
}

const IconButtons: React.FC<DynamicIconButton> = ({
  onClick = () => {},
  size = "medium",
  ariaLabel = "iconName",
  iconName,
}) => {
  return (
    <IconButton aria-label={ariaLabel} onClick={onClick} size={size}>
      {iconName}
    </IconButton>
  );
};

export default IconButtons;
