'use client';
import React from "react";
import IconButton from "@mui/material/IconButton";
import InsertEmoticonIcon from '@mui/icons-material/InsertEmoticon';

interface DynamicIconButton {
  onClick?: () => void;
  size?: "small" | "medium" | "large";
  ariaLabel?: string;
  iconName?: React.ReactNode;
  iconLabel?: string;  // New prop for icon label
  className?: string;
}

const IconButtons: React.FC<DynamicIconButton> = ({
  onClick = () => { },
  size = "medium",
  ariaLabel = "iconName",
  iconName = <InsertEmoticonIcon />,
  iconLabel = '',
  className = ''
}) => {
  return (
    <IconButton aria-label={ariaLabel} onClick={onClick} size={size} className={className}>
      {iconName}
       <span>{iconLabel}</span>
    </IconButton>
  );
};

export default IconButtons;
