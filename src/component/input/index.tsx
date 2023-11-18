// // components/DynamicInput.tsx

// import React from 'react';
// import TextField from '@mui/material/TextField';

// interface DynamicInputProps {
//   label: string;
//   placeholder?: string;
//   value: string;
//   onChange: (value: string) => void;
// }

// const Input: React.FC<DynamicInputProps> = ({
//   label,
//   placeholder,
//   value,
//   onChange,
// }) => {
//   return (
//     <TextField
//       label={label}
//       placeholder={placeholder}
//       variant="outlined"
//       fullWidth
//       value={value}
//       onChange={(e) => onChange(e.target.value)}
//     />
//   );
// };

// export default Input;
// DynamicInput.tsx

import { TextField } from '@mui/material';
import React, { ChangeEvent } from 'react';

interface InputWithTextProps {
    type?:string;
    label?: string; 
    value?: string; 
    className?:string;
    required?: boolean;
    defaultValue?: string;
    onChange: (event: ChangeEvent<HTMLInputElement>) => void;
    validate?: boolean;
}

const Inputs: React.FC<InputWithTextProps> = ({
    type,
    label, 
    value, 
    className,
    required = false,
    defaultValue,
    onChange,
    validate = false,
}) => {
    return (
        <div>
            {label && <label className="text-xs">{label}</label>}
            <div>
                <TextField
                    className={className}
                    id="inline-full-name"
                    type="text"
                    onChange={onChange}
                    required
                />
            </div>
            {value && <div className="text-sm">{value}</div>} {/* Add value */}
        </div>
    );
};

export default Inputs;
