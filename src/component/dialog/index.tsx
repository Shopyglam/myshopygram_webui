import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import React, { useState } from 'react';
import { MSButton } from '../button';
import IconButton from '@mui/material/IconButton';
import CloseIcon from '@mui/icons-material/Close';
import Typography from '@mui/material/Typography';
import { styled } from '@mui/material/styles';

interface DynamicDialogProps {
    handleSave?: (e: React.FormEvent) => void;
    buttonLabel?: string;
    dialogTitle?: string;
    dialogText?: React.ReactNode;
    cancelButtonLabel?: string;
    agreeButtonLabel?: string;
    className?: string;
    buttonStyle?: string;
    disableAgreeButton?: React.ReactNode;
}

const BootstrapDialog = styled(Dialog)(({ theme }) => ({
    '& .MuiDialogContent-root': {
        padding: theme.spacing(5),
    },
    '& .MuiDialogActions-root': {
        padding: theme.spacing(2),
    },
    '& .MuiPaper-root': {
        maxWidth: 'md',
        width: '100%',
    },
}));

export const DialogAlerts: React.FC<DynamicDialogProps> = ({
    handleSave = (e) => { },
    buttonLabel = 'open Me',
    dialogTitle = 'This is Dummy Title',
    cancelButtonLabel = 'Cancel',
    agreeButtonLabel = 'Save',
    dialogText,
    disableAgreeButton = false,
    buttonStyle = '',
    className = '',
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
            <MSButton
                onClick={handleClickOpen}
                text={buttonLabel}
                className={buttonStyle}
            />
            <BootstrapDialog onClose={handleClose} aria-labelledby="customized-dialog-title" open={open}>
                <DialogTitle sx={{ m: 0, p: 2 }} id="customized-dialog-title">
                    {dialogTitle}
                </DialogTitle>
                <IconButton
                    aria-label="close"
                    onClick={handleClose}
                    sx={{
                        position: 'absolute',
                        right: 8,
                        top: 8,
                        color: (theme) => theme.palette.grey[600],
                    }}
                >
                    <CloseIcon />
                </IconButton>
                <DialogContent dividers>
                    <Typography gutterBottom>{dialogText}</Typography>
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleClose}>{cancelButtonLabel}</Button>
                    <Button onClick={handleSave} autoFocus disabled={!!disableAgreeButton} >{agreeButtonLabel}</Button>
                </DialogActions>
            </BootstrapDialog>
        </>
    );
};
