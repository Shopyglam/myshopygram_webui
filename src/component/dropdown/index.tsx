import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select from "@mui/material/Select";
import { SelectChangeEvent } from "@mui/material";

interface DropdownProps {
  options?: string[];
  selectedOption?: string;
  onOptionChange: (option: string) => void;
  labelId?: any;
  size?: 'small' | 'medium' | 'large' |any;
}

export default function Dropdowns(props: DropdownProps) {
  const handleOptionChange = (event: SelectChangeEvent<string>) => {
    console.log(event.target.value);
    
    props.onOptionChange(event.target.value);
  };

  return (
    <FormControl size={props.size}>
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
