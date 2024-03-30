import React, { useState, useEffect } from 'react';
import { Autocomplete, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TextField, Checkbox, FormControlLabel, Paper, Button } from '@mui/material';
import { styled } from '@mui/system';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';

interface Data {
    id: number;
    name: string;
}

const initialData: Data[] = [
    { id: 1, name: 'White' },
    { id: 2, name: 'Black' },
    { id: 3, name: 'Orange' },
    { id: 4, name: 'Maroon' },
    { id: 5, name: 'Coral' },
    { id: 6, name: 'Red' },
    { id: 7, name: 'Yellow' },
    { id: 8, name: 'Lime green' },
    { id: 9, name: 'Sky blue' },
    { id: 10, name: 'Crimson Aqua' },
    { id: 11, name: 'Grey' },
    { id: 12, name: 'Purple' },
    { id: 13, name: 'Mustard Peach' },
    { id: 14, name: 'Violet' },
    { id: 15, name: 'Saffron' },
    { id: 16, name: 'Pink' },
    { id: 17, name: 'Tan' },
    { id: 18, name: 'Teal' },
    { id: 19, name: 'Navy Blue' },
    { id: 20, name: 'Turquoise' },
    { id: 21, name: 'Lavender' },
    { id: 22, name: 'Beige' },
    { id: 23, name: 'Lemon yellow' },
    { id: 24, name: 'Grape vine' },
    { id: 25, name: 'Indigo' },
    { id: 26, name: 'Fuchsia' },
    { id: 27, name: 'Amber' },
    { id: 28, name: 'Sea green' },
    { id: 29, name: 'Dark green' },
    { id: 30, name: 'Burgundy' },
];

const CustomCheckbox = styled((props) => (
    <Checkbox
        {...props}
        icon={<span className="MuiIconButton-label" style={{ borderRadius: '50%', width: 20, height: 20, border: '1px solid #ccc' }} />}
        checkedIcon={<span className="MuiIconButton-label" style={{ borderRadius: '50%', width: 20, height: 20, backgroundColor: '#1976d2', border: '1px solid #ccc' }} />}
    />
))({
    '.css-1j9j3q6-MuiButtonBase-root-MuiCheckbox-root': {
        marginLeft: '20px',
        '!important': true,
    },
}) as React.ComponentType<any>;

const Color: React.FC = () => {
    const [selectedByCheckbox, setSelectedByCheckbox] = useState<number | null>(null);
    const [selectedByAutocomplete, setSelectedByAutocomplete] = useState<Data | null>(null);
    const [options, setOptions] = useState<Data[]>(initialData);
    const [open, setOpen] = useState(false);

    const handleClickOpen = () => {
        setOpen(true);
    };

    const handleClose = () => {
        setOpen(false);
    };

    useEffect(() => {
        if (selectedByAutocomplete) {
            const updatedOptions = options.filter(option => option.id !== selectedByAutocomplete.id);
            setOptions([selectedByAutocomplete, ...updatedOptions]);
            setSelectedByCheckbox(selectedByAutocomplete.id);
        }
    }, [selectedByAutocomplete]);

    const handleAutocompleteChange = (event: React.SyntheticEvent, value: Data | null) => {
        setSelectedByAutocomplete(value);
    };

    const handleCheckboxChange = (id: number) => {
        setSelectedByCheckbox(id);
    };

    return (
        <div>
            <Button variant="outlined" onClick={handleClickOpen} className='mt-5'>
                Color
            </Button>
            <Dialog
                open={open}
                onClose={handleClose}
                aria-labelledby="alert-dialog-title"
                aria-describedby="alert-dialog-description"
            >
                <DialogContent>
                    <DialogContentText id="alert-dialog-description" className='w-80'>
                        <Autocomplete
                            options={options}
                            getOptionLabel={(option) => option.name}
                            renderInput={(params) => <TextField {...params} label="Choose item" />}
                            onChange={handleAutocompleteChange}
                            value={selectedByAutocomplete}
                        />
                        <TableContainer component={Paper}>
                            <Table>
                                <TableBody>
                                    {options.map((option) => (
                                        <TableRow key={option.id}>
                                            <TableCell padding="checkbox">
                                                <FormControlLabel
                                                    control={
                                                        <CustomCheckbox
                                                            checked={selectedByCheckbox === option.id}
                                                            onChange={() => handleCheckboxChange(option.id)}
                                                        />
                                                    }
                                                    label=""
                                                />
                                            </TableCell>
                                            <TableCell>{option.name}</TableCell>
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </TableContainer>
                    </DialogContentText>
                </DialogContent>
            </Dialog>
        </div>
    );
};

export default Color;
