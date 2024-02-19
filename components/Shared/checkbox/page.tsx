
// import React, { useState } from "react";
// import FormControlLabel from "@mui/material/FormControlLabel";
// import Checkbox, { CheckboxProps } from "@mui/material/Checkbox";
// import { SvgIconProps } from "@mui/material/SvgIcon";

// interface Checkbox {
//   label?: string;
//   size?: "small" | "medium";
//   color?: "msPrimaryBgColor" | "msSecondaryBgColor";
//   icon?: React.ReactElement<SvgIconProps>;
//   required?: boolean;
//   defaultChecked?: boolean;
//   disabled?: boolean;
// }
// const DynamicCheckbox: React.FC<Checkbox> = ({
//   label,
//   size = "medium",
// }) => {
//   const [checked, setChecked] = React.useState(true);
//   const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
//     setChecked(event.target.checked);
//   };
//   return <Checkbox checked={checked} onChange={handleChange} size={size}/>;
// };
// export default DynamicCheckbox;
'use client';
import React from "react";
import Checkbox from "@mui/material/Checkbox";
import { SvgIconProps } from "@mui/material/SvgIcon";

interface CheckboxProps {
  label?: string;
  size?: "small" | "medium";
  color?: "msPrimaryBgColor" | "msSecondaryBgColor";
  icon?: React.ReactElement<SvgIconProps>;
  required?: boolean;
  defaultChecked?: boolean;
  disabled?: boolean;
  checked?: boolean; // Added checked prop
  onChange?: (checked: boolean) => void; // Added onChange prop
}

const DynamicCheckbox: React.FC<CheckboxProps> = ({
  label,
  size = "medium",
  checked = false, // Set checked default value
  onChange, // Accept onChange prop
}) => {
  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const isChecked = event.target.checked;

    if (onChange) {
      onChange(isChecked);
    }
  };

  return (
    <Checkbox
      checked={checked}
      // onChange={handleChange}
      size={size}
      inputProps={{ "aria-label": "controlled-checkbox" }}
    />
  );
};

export default DynamicCheckbox;
