import * as React from "react";
import { styled } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import { grey } from "@mui/material/colors";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Modal from "@mui/material/Modal";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import FormControlLabel from "@mui/material/FormControlLabel";
import Checkbox from "@mui/material/Checkbox";
import { IconButton, Toolbar } from "@mui/material";
import Inputs from "@/components/Shared/input/page";
import { MSButton } from "@/components/Shared/button/page";

interface categoryDynamicData {
  open?: boolean;
  onClose?: () => void;
}

const initialState = {
  isSelectableListOpen: false,
};

export default function CategoryPicker(props: categoryDynamicData) {
  const [state, setState] = React.useState(initialState);

  const handleToggleSelectableList = () => {
    setState((prevState) => ({
      ...prevState,
      isSelectableListOpen: !prevState.isSelectableListOpen,
    }));
  };
  const rootRef = React.useRef<HTMLDivElement>(null);

  return (
    <>
      <div className="shadow p-4">
        <Modal
          open={props.open ?? false}
          aria-labelledby="server-modal-title"
          aria-describedby="server-modal-description"
          sx={{
            display: "flex",
            p: 1,
            alignItems: "center",
            justifyContent: "center",
          }}
          container={() => rootRef.current}
        >
          <Box
            sx={{
              position: "relative",
              width: 650,
              height: 400,
              bgcolor: "background.paper",
              boxShadow: (theme) => theme.shadows[5],
              p: 2,
            }}
          >
            <Toolbar>
              <IconButton
                className="p-0"
                edge="start"
                color="inherit"
                aria-label="back"
                onClick={props.onClose}
              >
                <ArrowBackIcon />
              </IconButton>
              <Typography
                variant="h6"
                className="text-neutral-950 ml-2"
                component="div"
              >
                Category Picker
              </Typography>
            </Toolbar>
            <div>
              <Inputs
                text="input"
                className="w-full"
                placeholder="Search your category here"
              />
            </div>
            <p className="py-5 text-center">OR</p>
            <div>
              <MSButton
                size="large"
                variant="contained"
                className={`rounded-full w-full bgPurple`}
                text="Select Super Category"
                onClick={handleToggleSelectableList}
              />
            </div>
          </Box>
        </Modal>

        {/* Render selectable list */}
        <Modal
          open={state.isSelectableListOpen}
          onClose={handleToggleSelectableList}
          aria-labelledby="server-modal-title"
          aria-describedby="server-modal-description"
          sx={{
            display: "flex",
            p: 1,
            alignItems: "center",
            justifyContent: "center",
          }}
          container={() => rootRef.current}
        >
          <Box
            sx={{
              position: "relative",
              width: 650,
              height: 400,
              bgcolor: "background.paper",
              boxShadow: (theme) => theme.shadows[5],
              p: 2,
            }}
          >
            <div className="flex justify-between">
              <MSButton
                text="cancel"
                className="bgPurple"
                onClick={handleToggleSelectableList}
              />
              <Inputs
                text="input"
                className="w-full mx-4"
                placeholder="Search your category here"
              />
            </div>
            <div>
              {categoryList.map((x: any) => (
                <div onClick={handleToggleSelectableList} className="mt-2">
                  <FormControlLabel control={<Checkbox />} label={x.title} />
                </div>
              ))}
            </div>
          </Box>
        </Modal>
      </div>
    </>
  );
}

const categoryList = [
  { title: "The Shawshank Redemption" },
  { title: "The Godfather" },
  { title: "The Godfather: Part II" },
  { title: "The Dark Knight" },
  { title: "12 Angry Men" },
  { title: "Schindler's List" },
  { title: "Pulp Fiction" },
  { title: "The Lord of the Rings: The Return of the King" },
  { title: "The Good, the Bad and the Ugly" },
  { title: "Fight Club" },
  { title: "The Lord of the Rings: The Fellowship of the Ring" },
  { title: "Star Wars: Episode V - The Empire Strikes Back" },
  { title: "Forrest Gump" },
  { title: "Inception" },
  { title: "The Lord of the Rings: The Two Towers" },
  { title: "One Flew Over the Cuckoo's Nest" },
  { title: "Goodfellas" },
  { title: "The Matrix" },
  { title: "Seven Samurai" },
  { title: "Star Wars: Episode IV - A New Hope" },
  { title: "City of God" },
  { title: "Se7en" },
  { title: "The Silence of the Lambs" },
  { title: "It's a Wonderful Life" },
  { title: "Life Is Beautiful" },
  { title: "The Usual Suspects" },
  { title: "Léon: The Professional" },
  { title: "Spirited Away" },
  { title: "Saving Private Ryan" },
  { title: "Once Upon a Time in the West" },
  { title: "American History X" },
  { title: "Interstellar" },
  { title: "Casablanca" },
  { title: "City Lights" },
  { title: "Psycho" },
  { title: "The Green Mile" },
  { title: "The Intouchables" },
  { title: "Modern Times" },
  { title: "Raiders of the Lost Ark" },
  { title: "Rear Window" },
  { title: "The Pianist" },
];
