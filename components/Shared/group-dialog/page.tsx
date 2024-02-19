'use client';
import * as React from "react";
import Button from "@mui/material/Button";
import Dialog, { DialogProps } from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import DialogTitle from "@mui/material/DialogTitle";
import AddIcon from '@mui/icons-material/Add';
import theme from "../../../styles/theme";
import { useState } from "react";
import  ModalProduct  from "../Group-modal/page";
import style from '../../Pages/seller/shop/style.module.css'
import SubHeader from "../subheader/page";
import Inputs from "../input/page";
import { ResellerCard } from "../reseller-card/page";
import { DynamicFabButton } from "../fabButton/page";
import { MSButton } from "../button/page";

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
export const ScrollDialogg: React.FC<DynamicDialogProps> = ({
 
    handleSave = (e) => { },
    buttonLabel = 'open Me',
    // dialogTitle = 'Add Group',
    // cancelButtonLabel = 'Cancel',
    agreeButtonLabel = 'Save',
    dialogText,
    disableAgreeButton = false,
    buttonStyle = '',
    className = '',
}) => {
  const [open, setOpen] = React.useState(false);
  const [scroll, setScroll] = React.useState<DialogProps["scroll"]>("paper");
  const [isModalOpen, setIsModalOpen] = useState(false);
  

  const handleClickOpen = (scrollType: DialogProps["scroll"]) => () => {
    setOpen(true);
    setScroll(scrollType);
  };

  const handleClose = () => {
    setOpen(false);
  };
  function goToSelectProduct() {
    setIsModalOpen(true);
    
    
}


  const descriptionElementRef = React.useRef<HTMLElement>(null);
  React.useEffect(() => {
    if (open) {
      const { current: descriptionElement } = descriptionElementRef;
      if (descriptionElement !== null) {
        descriptionElement.focus();
      }
    }
  }, [open]);
  const customStyles: React.CSSProperties = {
    backgroundColor: 'red',
    borderRadius: '10px',
  };
  return (
    <React.Fragment>
      <Button onClick={handleClickOpen("paper")}>{buttonLabel}</Button>
      <Dialog
        open={open}
        onClose={handleClose}
        scroll={scroll}
        aria-labelledby="scroll-dialog-title"
        aria-describedby="scroll-dialog-description"
        sx={{
          "& .MuiDialog-paper": {
            // Access theme properties for height and width
            height: theme.spacing(60), // Example: Set the height to 60 spacing units
            width: theme.spacing(80), // Example: Set the width to 80 spacing units
          },
        }}
      >
        {/* <DialogTitle id="scroll-dialog-title">{dialogTitle }</DialogTitle> */}
        <DialogContent dividers={scroll === "paper"}>
            <SubHeader title="Add Group"/>
          <DialogContentText
            id="scroll-dialog-description"
            ref={descriptionElementRef}
            tabIndex={-1}
          >
           <Inputs label="Group Name" className="w-full"/>
           <div className={style.cardContainer}>
          <ResellerCard  />
          <ResellerCard isProductHandle="Add to my Shop" postButton="Post" />
          <ResellerCard isProductHandle="Add to my Shop" postButton="Post" />
          <ResellerCard isProductHandle="Add to my Shop" postButton="Post" />
          <ResellerCard isProductHandle="Add to my Shop" postButton="Post" />
        </div>
           <DynamicFabButton
                    iconName={<AddIcon />}
                    color="msSecondaryBgColor"
                    className="absolute bottom-16 right-6"
                    onClick={goToSelectProduct} 
               />
                {/* {isModalOpen && <ModalProduct />} */}
                {isModalOpen && <ModalProduct onClose={function (): void {
              throw new Error("Function not implemented.");
            } } />}
          </DialogContentText>

        </DialogContent>
        <DialogActions>
          {/* <Button onClick={handleClose}>{cancelButtonLabel}</Button> */}
          <MSButton onClick={handleClose} className="w-full" text="Save" color="msSecondaryBgColor"/>
        </DialogActions>
      </Dialog>
    </React.Fragment>
  );
}

