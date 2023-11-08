import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select from "@mui/material/Select";
import { SelectChangeEvent } from "@mui/material";

interface DropdownProps {
  options?: string[];
  selectedOption?: string;
  onOptionChange: (option: string) => void;
  labelId?: string;
  size?: 'small' | 'medium' | 'large';
}

export default function Dropdowns(props: DropdownProps) {
  const handleOptionChange = (event: SelectChangeEvent<string>) => {
    props.onOptionChange(event.target.value);
  };

  return (
    <FormControl>
      <Select
        labelId={props.labelId}
        value={props.selectedOption}
        onChange={handleOptionChange}
      >
        {props?.options?.map((option) => (
          <MenuItem key={option} value={option}>
            {option}
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );
}
