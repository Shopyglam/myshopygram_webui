import { MSButton } from "@/components/Shared/button/page";
import Inputs from "@/components/Shared/input/page";
import SubHeader from "@/components/Shared/subheader/page";
import * as React from "react";
import { Global } from "@emotion/react";
import { styled } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import { grey } from "@mui/material/colors";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";
import Skeleton from "@mui/material/Skeleton";
import Typography from "@mui/material/Typography";
import SwipeableDrawer from "@mui/material/SwipeableDrawer";

const drawerBleeding = 56;

interface Props {
  /**
   * Injected by the documentation to work in an iframe.
   * You won't need it on your project.
   */
  window?: () => Window;
}

const Root = styled("div")(({ theme }) => ({
  height: "100%",
  backgroundColor:
    theme.palette.mode === "light"
      ? grey[100]
      : theme.palette.background.default,
}));

const StyledBox = styled("div")(({ theme }) => ({
  backgroundColor: theme.palette.mode === "light" ? "#fff" : grey[800],
}));

const Puller = styled("div")(({ theme }) => ({
  width: 30,
  height: 6,
  backgroundColor: theme.palette.mode === "light" ? grey[300] : grey[900],
  borderRadius: 3,
  position: "absolute",
  top: 8,
  left: "calc(50% - 15px)",
}));

export default function CategoryPicker(props: Props) {
  const { window } = props;
  const [open, setOpen] = React.useState(false);

  const toggleDrawer = (newOpen: boolean) => () => {
    setOpen(newOpen);
  };

  // This is used only for the example
  const container =
    window !== undefined ? () => window().document.body : undefined;
  return (
    <>
      <SubHeader title="category picker" />

      <div className="shadow p-4">
        <div>
          <Inputs placeholder="category" label="category" className="w-full" />
          <p className="text-center py-2">OR</p>
        </div>
        {/* <Root> */}
        {/* <CssBaseline /> */}
        <Global
          styles={{
            ".MuiDrawer-root > .MuiPaper-root": {
              height: `calc(100% - ${drawerBleeding}px)`,
              width: `calc(50% - ${drawerBleeding}px)`,
              overflow: "visible",
            },
          }}
        />
        <Box sx={{ textAlign: "center", pt: 1 }}>
          <MSButton
            text="Select Super Category"
            onClick={toggleDrawer(true)}
            className="w-full bgPurple"
          />
        </Box>
        <SwipeableDrawer
          container={container}
          anchor="bottom"
          open={open}
          onClose={toggleDrawer(false)}
          onOpen={toggleDrawer(true)}
          swipeAreaWidth={drawerBleeding}
          disableSwipeToOpen={false}
          ModalProps={{
            keepMounted: true,
          }}
        >
          <StyledBox
            sx={{
              px: 2,
              pb: 2,
              height: "100%",
              overflow: "auto",
              alignItems:"center"
            }}
          >
            <Button onClick={toggleDrawer(false)}>Cancel</Button>
            <h1>Additional Data Goes Here</h1>
            {/* Add more content as needed */}
          </StyledBox>
        </SwipeableDrawer>
      </div>
      {/* </Root> */}
    </>
  );
}
