import React, { useState } from 'react';
import Button from '@mui/material/Button';
import CircularProgress from '@mui/material/CircularProgress';

interface DynamicButtonLoderProps {
  text?: string;
  onClick?: () => void;
  color?: 'msPrimaryBgColor' | 'msSecondaryBgColor';
  variant?: 'text' | 'outlined' | 'contained';
  size?: 'small' | 'medium' | 'large';
  disabled?: boolean;
  loderSize?:number;
}
export default function LoadingButtons(props:DynamicButtonLoderProps){
    return (
       <>
        <Button
        variant={props.variant}
        className={`${props.color} !important`}
        onClick={props.onClick}
        disabled={props.disabled}
      >
        {props.disabled ? <CircularProgress size={props.loderSize} className={`${props.color} !important`} /> : '' } {props.text}
      </Button>
       </>
      );
}