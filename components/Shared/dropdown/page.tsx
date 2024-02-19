import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select from "@mui/material/Select";
import { SelectChangeEvent } from "@mui/material";
import React from "react";
import InputLabel from "@mui/material/InputLabel";

interface Dropdown {
  labelName?: string;
  options?: string[];
  onOptionChange?: (event: SelectChangeEvent<string> | undefined) => void;
  labelId?: string;
  size?: "small" | "medium" | undefined;
  className?: string;
  label?: String;
  selectedOption?: string;
}

export default function Dropdowns({
  labelName = "Name",
  options = ["ABCD", "1234", "A1B2C3"],
  onOptionChange,
  labelId = "demo-simple-select-label",
  size = "small",
  className = "",
  label = "Dropdown",
  selectedOption,
}: Dropdown) {
  return (
    <>
      <FormControl className="w-full">
        <InputLabel id="demo-simple-select-label">{labelName}</InputLabel>
        <Select
          label={label}
          size={size}
          className={className}
          labelId={labelId}
          value={selectedOption}
          onChange={onOptionChange}
        >
          {options?.map((option) => (
            <MenuItem key={option} value={option}>
              {option}
            </MenuItem>
          ))}
          <MenuItem>Cancel</MenuItem>
        </Select>
      </FormControl>
    </>
  );
}
