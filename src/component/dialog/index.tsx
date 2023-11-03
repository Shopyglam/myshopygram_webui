import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import React, { useState } from 'react';

interface DynamicDialogProps {
    onClick?: () => void;
    buttonLabel?: string;
    dialogTitle?: string;
    dialogText?: string;
    cancelButtonLabel?: string;
    agreeButtonLabel?: string;
    className?: string
}

export const DialogAlerts: React.FC<DynamicDialogProps> = ({

    //  Dialog box Default Values
    onClick = () => { },
    buttonLabel = 'This is Dummy Label',
    dialogTitle = 'This is Dummy Title',
    dialogText = 'This is Dummy Text',
    cancelButtonLabel = 'Cancel',
    agreeButtonLabel = 'Save',
    className = ''
}) => {

    const [open, setOpen] = useState(false);

    const handleClickOpen = () => {
        setOpen(true);
    };

    const handleClose = () => {
        setOpen(false);
    };

    return (
        <>
            <Button variant="contained" onClick={handleClickOpen}>
                {buttonLabel}
            </Button>
            <Dialog
                open={open}
                onClose={handleClose}
                aria-labelledby="alert-dialog-title"
                aria-describedby="alert-dialog-description"
            >
                <DialogTitle id="alert-dialog-title">
                    {dialogTitle}
                </DialogTitle>
                <DialogContent>
                    <DialogContentText id="alert-dialog-description">
                        {dialogText}
                    </DialogContentText>
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleClose}>{cancelButtonLabel}</Button>
                    <Button onClick={handleClose} autoFocus>{agreeButtonLabel}</Button>
                </DialogActions>
            </Dialog>
        </>
    );
}