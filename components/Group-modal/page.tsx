// ModalProduct.js
import React from "react";
import Button from "@mui/material/Button";
import Dialog, { DialogProps } from "@mui/material/Dialog";
import DialogActions from "@mui/material/DialogActions";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import SubHeader from "../subheader/page";
import theme from "../../styles/theme";

interface ModalProductProps {
  onClose: () => void;
}

const ModalProduct: React.FC<ModalProductProps> = ({ onClose }) => {
//   const [scroll, setScroll] = React.useState("paper");
  const [scroll, setScroll] = React.useState<DialogProps["scroll"]>("paper");

  const descriptionElementRef = React.useRef<HTMLElement>(null);

  React.useEffect(() => {
    const { current: descriptionElement } = descriptionElementRef;
    if (descriptionElement !== null) {
      descriptionElement.focus();
    }
  }, []);

  return (
    <Dialog
      open={true} // Always open when isModalOpen is true
      onClose={onClose}
      scroll={scroll}
      aria-labelledby="scroll-dialog-title"
      aria-describedby="scroll-dialog-description"
      sx={{
        "& .MuiDialog-paper": {
          height: theme.spacing(60),
          width: theme.spacing(80),
        },
      }}
    >
      <DialogContent dividers={scroll === "paper"}>
        <SubHeader title="Add Group" />
        <DialogContentText
          id="scroll-dialog-description"
          ref={descriptionElementRef}
          tabIndex={-1}
        ></DialogContentText>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button onClick={onClose}>Save</Button>
      </DialogActions>
    </Dialog>
  );
};

export default ModalProduct;
