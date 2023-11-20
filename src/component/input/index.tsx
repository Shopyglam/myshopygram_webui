import TextField from '@mui/material/TextField';
interface InputWithTextProps {
    type?: string;
    label?: string;
    value?: string;
    className?: string;
    required?: boolean;
    defaultValue?: string;
    onChange?: (event: React.ChangeEvent<HTMLInputElement>) => void;
    validate?: boolean;
}

const Inputs: React.FC<InputWithTextProps> = ({
    type,
    label,
    value,
    className,
    required = false,
    defaultValue,
    onChange = () => {},
    validate = false,
}) => {
    return (
        <div>
            <div>
                <TextField
                    className={className}
                    id="outlined-basic"
                    label={label} 
                    variant="outlined"
                    type={type}
                    onChange={onChange}
                    required={required}
                    defaultValue={defaultValue}
                />
            </div>
        </div>
    );
};

export default Inputs;
