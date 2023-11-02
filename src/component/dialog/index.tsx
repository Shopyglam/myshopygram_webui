import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import React, { useState } from 'react';

//  Dialog Alerts Component 
interface DynamicDialogProps {
    onClick?: () => void;
    buttonLabel?: string;
    dialogTitle?: string;
    dialogText?: string;
    cancelButtonLabel?: string;
    agreeButtonLabel?: string;
    className?: string
}

export const DialogAlerts = (props: DynamicDialogProps) => {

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
                {props.buttonLabel}
            </Button>
            <Dialog
                open={open}
                onClose={handleClose}
                aria-labelledby="alert-dialog-title"
                aria-describedby="alert-dialog-description"
            >
                <DialogTitle id="alert-dialog-title">
                    {props.dialogTitle}
                </DialogTitle>
                <DialogContent>
                    <DialogContentText id="alert-dialog-description">
                        {props.dialogText}
                    </DialogContentText>
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleClose}>{props.cancelButtonLabel}</Button>
                    <Button onClick={handleClose} autoFocus>
                        {props.agreeButtonLabel}
                    </Button>
                </DialogActions>
            </Dialog>
        </>
    );
}