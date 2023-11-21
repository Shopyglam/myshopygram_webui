import React from 'react';
import Button from '@mui/material/Button';
interface DynamicButtonProps {
  text?: string;
  onClick?: () => void;
  color?: 'msPrimaryBgColor' | 'msSecondaryBgColor';
  variant?: 'text' | 'outlined' | 'contained';
  size?: 'small' | 'medium' | 'large';
  className?: string;
  disabled?: boolean;
  type?: "submit" | "button" | "reset";
}
export const MSButton: React.FC<DynamicButtonProps> = (
  {
    text = 'Button',
    onClick = () => { },
    size = 'large',
    color = 'msPrimaryBgColor',
    variant = 'contained',
    disabled,
    type,
    className = ''
  }) => {
  return (
    <Button
      variant={variant}
      size={size}
      onClick={onClick}
      className={`${color} ${className} normal-case !important`}
      disabled={disabled}
      type={type}
    >
      {text}
    </Button>);
};