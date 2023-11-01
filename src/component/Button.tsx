// "use client";
// import React from "react";
// import Button from "@mui/material/Button";
// import Stack from "@mui/material/Stack";
// import Link from "next/link";

// export default function Buttons(props: any) {
//     const divStyle = {
//     height: props.height,
//     width: props.width,
//     borderRadius:props.radius,
//     backgroundColor:props.color,
//     Padding:'0px 10px'
//   };
//   return (
//     <div>
//       <Stack direction="row" spacing={2}>
//           <Button
//             size={props.size}
//             variant={props.variant}
//             className={props.className}
//             style={divStyle}
//           >
//             {props.name}
//           </Button>
//       </Stack>
//     </div>
//   );
// }

// import React from 'react';
// import Button from '@mui/material/Button';

// interface MSButtonProps {
//   text: string;
//   size: 'medium' | 'small';
//   onClick: () => void;
//   color?: 'inherit' | 'primary' | 'secondary' ;
//   variant?: 'text' | 'outlined' | 'contained';
// }

// export const MSButton: React.FC<MSButtonProps> = ({ color = 'primary', variant = 'contained', size = 'medium'}) => {
//   return (
//     <Button variant={variant} color={color} size={size} >
    
//     </Button>
//   );
// };

// DynamicMuiButton.js
// components/DynamicMuiButton.tsx
// components/MSButton.tsx
// import React from 'react';
// import Button, { ButtonProps } from '@mui/material/Button';

// interface MSButtonProps extends ButtonProps {
//   text?: string;
// }

// const MSButton: React.FC<MSButtonProps> = ({ text, ...rest }) => {
//   return <Button {...rest}>{text}</Button>;
// };

// MSButton.defaultProps = {
//   color: 'primary',
//   variant: 'contained',
//   text: 'Button',
  
//   onClick: () => {
//   },
// };

// export default MSButton;
import React from 'react';
import Button from '@mui/material/Button';

interface DynamicButtonProps {
  text?: string;
  onClick?: () => void;
  color?: 'inherit' | 'primary' | 'secondary';
  variant?: 'text' | 'outlined' | 'contained';
  size?: 'small' | 'medium' | 'large';
  className?:any;
}

export const MSButton: React.FC<DynamicButtonProps> = ({ text = 'Button', onClick = () => {}, size='large',  color = 'inherit', variant = 'contained',className={} }) => {
  return (
    <Button variant={variant} color={color} size={size} onClick={onClick} className={className}>
      {text}
    </Button>
  );
};