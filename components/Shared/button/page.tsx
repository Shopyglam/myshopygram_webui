'use client';
import React from 'react';
import Button from '@mui/material/Button';
interface DynamicButtonProps {
  text?: React.ReactNode;
  onClick?: () => void;
  color?: 'msPrimaryBgColor' | 'msSecondaryBgColor' | 'bgPinkishRed' | 'bgRedMaroon';
  variant?: 'text' | 'outlined' | 'contained';
  size?: 'small' | 'medium' | 'large';
  className?: string;
  disabled?: boolean;
  type?: "submit" | "button" | "reset";
  startIcon?:React.ReactNode;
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
    className = '',
    startIcon
  }) => {
  return (
    <Button
      variant={variant}
      size={size}
      onClick={onClick}
      className={`${color} ${className} normal-case custom-button !important `}
      disabled={disabled}
      type={type}
      startIcon={startIcon}
    >
      {text}
    </Button>);
};