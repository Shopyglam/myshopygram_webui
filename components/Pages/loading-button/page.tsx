'use client';
import React from 'react';
import LoadingButton from '@mui/lab/LoadingButton';
import SaveIcon from '@mui/icons-material/Save';
interface DynamicButtonLoderProps {
  text?: string;
  onClick?: () => void;
  color?: 'msPrimaryBgColor' | 'msSecondaryBgColor';
  variant?: 'text' | 'outlined' | 'contained';
  size?: 'small' | 'medium' | 'large';
  disabled?: boolean;
  loadingPosition?:'start' | 'end';
  icon?:React.ReactNode
}
export default function LoadingButtons({text='exaple',onClick=()=>{},disabled=true,color='msSecondaryBgColor',variant="contained",size="large",loadingPosition="start",icon=<SaveIcon/>}:DynamicButtonLoderProps){
    return (
       <>
        <LoadingButton
          onClick={onClick}
          loading={disabled}
          loadingPosition={loadingPosition}
          startIcon={icon}
          variant={variant}
          size={size}
        >
          <span>{text}</span>
        </LoadingButton>
       </>
      );
}