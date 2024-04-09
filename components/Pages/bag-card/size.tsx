import React from "react";
import Dialog from "@mui/material/Dialog";
import DialogContent from "@mui/material/DialogContent";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import CloseIcon from "@mui/icons-material/Close";
import Button from "@mui/material/Button";

interface OrderDialogProps {
  open: boolean;
  onClose: () => void;
  size: string;
  quantity: string;
  onSizeSelect: (size: string) => void;
  onQuantityIncrease: () => void;
  onQuantityDecrease: () => void;
}

const OrderDialog: React.FC<OrderDialogProps> = ({
  open,
  onClose,
  size,
  quantity,
  onSizeSelect,
  onQuantityIncrease,
  onQuantityDecrease,
}) => {

  const handleSizeSelect = (selectedSize: string) => {
    onSizeSelect(selectedSize);
    console.log("Selected Size:", selectedSize);
  };

  const handleQuantityIncrease = () => {
    onQuantityIncrease();
    console.log("Increased:", parseInt(quantity));
  };

  const handleQuantityDecrease = () => {
    onQuantityDecrease();
    console.log("Decreased :", parseInt(quantity) );
  };

  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogContent>
        <div style={{ display: "flex", justifyContent: "space-between" }}>
          <Typography variant="h6"></Typography>
          <IconButton onClick={onClose} size="small">
            <CloseIcon />
          </IconButton>
        </div>
        <Typography variant="subtitle1" style={{ marginTop: 20 }}>
          Selected Size: {size}
        </Typography>
        <div style={{ display: "flex", gap: 10, marginTop: 10 }}>
          {[24, 26, 28, 30, 32, 34, 36].map((sizeOption) => (
            <Button
              key={sizeOption}
              variant={sizeOption.toString() === size ? "contained" : "outlined"}
              color="primary"
              size="small"
              onClick={() => handleSizeSelect(sizeOption.toString())}
              style={sizeOption.toString() === size ? { backgroundColor: "#7D2C42", color: "#fff" } : undefined}
            >
              {sizeOption}
            </Button>
          ))}
        </div>
        <Typography variant="subtitle1" style={{ marginTop: 20 }}>
          Selected Quantity: {quantity}
        </Typography>
        <div style={{ display: "flex", alignItems: "center", marginTop: 10 }}>
          <Button
            variant="outlined"
            color="primary"
            size="small"
            onClick={handleQuantityDecrease}
          >
            -
          </Button>
          <Typography variant="body1" style={{ margin: "0 10px" }}>{quantity}</Typography>
          <Button
            variant="outlined"
            color="primary"
            size="small"
            onClick={handleQuantityIncrease}
          >
            +
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default OrderDialog;
