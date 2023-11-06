// import { FormControlLabel } from "@mui/material";
// import Checkbox from "@mui/material/Checkbox";
// import { useState } from "react";



// interface Checkbox {
//   label: string;
//   size?: 'small' | 'medium';
//   color?: 'primary' | 'secondary';
// }
// const CheckBoxs: React.FC<Checkbox> = ({ label }) => {
//   const [checked, setChecked] = useState(false);
//   const [error, setError] = useState(false);

//   const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
//     setChecked(event.target.checked);
//     setError(event.target.checked ? false : true);
//   };
//   return (
//     <>
//     <FormControlLabel
//       control={<Checkbox checked={checked} onChange={handleChange} />}
//       label={label}
      
//       />
//       {/* <Checkbox inputProps={{ "aria-label": "controlled" }} /> */}
//       </>
//   );
// }
// export default CheckBoxs;




// import React, { useState } from 'react';
// import FormControlLabel from '@mui/material/FormControlLabel';
// import Checkbox from '@mui/material/Checkbox';

// interface DynamicCheckboxProps {
//   label: string;
//   size?: 'small' | 'medium';
//   color?: 'primary' | 'secondary';
//   icon?: JSX.Element;
//   required?: boolean;
// }

// const DynamicCheckbox: React.FC<DynamicCheckboxProps> = ({
//   label,
//   size = 'medium',
//   color = 'primary',
//   icon,
//   required = false,
// }) => {
//   const [checked, setChecked] = useState(false);
//   const [error, setError] = useState(required);

//   const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
//     setChecked(event.target.checked);
//     setError(event.target.checked ? false : required);
//   };

//   return (
//     <FormControlLabel
//       control={
//         <Checkbox
//           checked={checked}
//           onChange={handleChange}
//           icon={icon}
//           checkedIcon={icon}
//           color={color}
//           size={size}
//         />
//       }
//       label={label}
//       required={required}
//       // error={error}
//     />
//   );
// };

// export default DynamicCheckbox;




// DynamicCheckbox.tsx
import React, { useState } from 'react';
import FormControlLabel from '@mui/material/FormControlLabel';
import Checkbox, { CheckboxProps } from '@mui/material/Checkbox';
import { SvgIconProps } from '@mui/material/SvgIcon';

interface Checkbox extends CheckboxProps {
  label: string;
  size?: 'small' | 'medium';
  color?: 'msPrimaryBgColor' | 'msSecondaryBgColor' | any;
  icon?: React.ReactElement<SvgIconProps>;
  required?: boolean;
  defaultChecked?: boolean;
  disabled?: boolean;
}

const DynamicCheckbox: React.FC<Checkbox> = ({
  label,
  size = 'medium',
  color = 'msSecondaryBgColor',
  icon,
  required = false,
  defaultChecked = true,
  disabled = true,
  ...rest
}) => {
  // const [checked, setChecked] = useState(false);
  const [checked, setChecked] = useState(defaultChecked);
  const [error, setError] = useState(required);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setChecked(event.target.checked);
    setError(event.target.checked ? false : required);
  };

  return (
    <FormControlLabel
      control={
        <Checkbox
          {...rest}
          checked={checked}
          onChange={handleChange}
          icon={icon}
          checkedIcon={icon}
          color={color}
          size={size}
          disabled={disabled}
        />
      }
      label={label}
      required={required}
    />
  );
};
export default DynamicCheckbox;
