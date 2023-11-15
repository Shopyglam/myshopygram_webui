import React from 'react';
import Button from '@mui/material/Button';
interface DynamicButtonProps {
  text?: string;
  onClick?: () => void;
  color?: 'msPrimaryBgColor' | 'msSecondaryBgColor';
  variant?: 'text' | 'outlined' | 'contained';
  size?: 'small' | 'medium' | 'large';
  className?: string
}
export const MSButton: React.FC<DynamicButtonProps> = (
  {
    text = 'Button',
    onClick = () => { },
    size = 'large',
    color = 'msPrimaryBgColor',
    variant = 'contained',
    className = ""
  }) => {
  return (
    <Button
      variant={variant}
      size={size}
      onClick={onClick}
      className={`${color} ${className} !important`}
    >
      {text}
    </Button>);
};