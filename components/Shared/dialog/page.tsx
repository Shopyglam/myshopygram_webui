'use client'
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import React, { useState } from 'react';
import { MSButton } from '../button/page';
import IconButton from '@mui/material/IconButton';
import CloseIcon from '@mui/icons-material/Close';
import { styled } from '@mui/material/styles';
import Slide from '@mui/material/Slide';
import { TransitionProps } from '@mui/material/transitions';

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
    disableAgreeButton?: React.ReactNode;
    fullScreen?: boolean;
}

const BootstrapDialog = styled(Dialog)(({ theme }) => ({
    '& .MuiDialogContent-root': {
        padding: theme.spacing(5),
    },
    '& .MuiPaper-root': {
        maxWidth: 'md',
        width: '100%',
    },
}));

const Transition = React.forwardRef(function Transition(
    props: TransitionProps & {
        children: React.ReactElement;
    },
    ref: React.Ref<unknown>,
) {
    return <Slide direction="up" ref={ref} {...props} />;
});

export const DialogBox: React.FC<DynamicDialogProps> = ({
    handleSave = (e) => { },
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
                <DialogContent dividers className='p-0'>
                    <div>
                        {contentData}
                    </div>
                </DialogContent>
                <DialogActions>
                    {!hideCancelButton && (
                        <Button onClick={handleClose}>{cancelButtonLabel}</Button>
                    )}
                    {!hideAgreeButton && (
                        <Button onClick={handleSave} autoFocus disabled={!!disableAgreeButton}>{agreeButtonLabel}</Button>
                    )}
                </DialogActions>
            </BootstrapDialog>
        </>
    );
};
