'use client'
import React, { useState, forwardRef } from 'react';
import {
    Button,
    Dialog,
    DialogActions,
    DialogContent,
    DialogTitle,
    IconButton,
    Slide
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { styled } from '@mui/material/styles';
import { TransitionProps } from '@mui/material/transitions';
import { MSButton } from '../button/page';

interface DynamicDialogProps {
    handleSave?: (e: React.FormEvent) => void;
    buttonLabel?: React.ReactNode;
    dialogTitle?: string;
    contentData?: React.ReactNode;
    cancelButtonLabel?: string;
    agreeButtonLabel?: string;
    hideCancelButton?: boolean;
    hideAgreeButton?: boolean;
    className?: string;
    buttonStyle?: string;
    disableAgreeButton?: boolean;
    fullScreen?: boolean;
}

const BootstrapDialog = styled(Dialog)(({ theme }) => ({
    '& .MuiDialogContent-root': {
        padding: theme.spacing(5),
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
    },
    '& .MuiPaper-root': {
        maxWidth: 'md',
        width: '60%',
        height: '80%',
        [theme.breakpoints.down('sm')]: {
            width: '100%',
            height: '100%',
            margin: 0,
        },
    },
}));

const Transition = forwardRef(function Transition(
    props: TransitionProps & { children: React.ReactElement },
    ref: React.Ref<unknown>,
) {
    return <Slide direction="up" ref={ref} {...props} />;
});

export const DialogBox: React.FC<DynamicDialogProps> = ({
    handleSave = () => { },
    buttonLabel = 'Click To Open',
    dialogTitle = 'This is Dummy Title',
    cancelButtonLabel = 'Cancel',
    agreeButtonLabel = 'Save',
    contentData = 'Add content data',
    hideCancelButton = false,
    hideAgreeButton = false,
    disableAgreeButton = false,
    buttonStyle = '',
    className = '',
    fullScreen = false,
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
            <BootstrapDialog
                onClose={handleClose}
                aria-labelledby="customized-dialog-title"
                open={open}
                fullScreen={fullScreen}
                TransitionComponent={Transition}
            >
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
                <DialogContent dividers className={className} style={{display:'contents'}}>
                    {contentData}
                </DialogContent>
                <DialogActions>
                    {!hideCancelButton && (
                        <Button onClick={handleClose}>{cancelButtonLabel}</Button>
                    )}
                    {!hideAgreeButton && (
                        <Button
                            onClick={handleSave}
                            autoFocus
                            disabled={disableAgreeButton}
                        >
                            {agreeButtonLabel}
                        </Button>
                    )}
                </DialogActions>
            </BootstrapDialog>
        </>
    );
};
