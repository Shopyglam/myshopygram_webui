import AutoCompletes from "../component/AutoComplete";
import Badges from "../component/Badge";
import {MSButton} from "../component/Button";
import ButtonGroups from "../component/ButtonGroup";
import Cards from "../component/Card";
import CheckBoxs from "../component/Checkbox";
import Chips from "../component/Chip";
import { DialogAlerts, FormDialog } from "../component/Dialogs";
import Dropdowns from "../component/Dropdown";
import IconButtons from "../component/Icon-Button";
import Inputs from "../component/Input";
import RadioButtons from "../component/RadioButtonsGroup";
import Textareas from "../component/Textarea";
import Header from "../shared/header"


const Home2: React.FC = () => {
  return (
    <div  className="top">
      Home Page working!!
      {/* <Inputs placeholder="name" width="100%" label="name" /> */}
      {/* <MSButton
        size="small"
        variant="contained"
        color="primary" text={"Button"} onClick={() => { }}  /> */}
        <MSButton text="Fareed"/>
      {/* <IconButtons size="sm" ariaLabel="delete" fontSize="" iconName="" />
      <ButtonGroups
        variant="contained"
        ariaLabel="outlined primary button group"
        size=""
        color=""
        orientation=""
      /> */}
      {/* <Textareas />
      <Dropdowns />
      <AutoCompletes />
      <CheckBoxs />
      <Cards />
      <Badges
        count="99" />
      <Chips
        label="Tags" />
      <DialogAlerts
        buttonLabel="Open alert dialog"
        dialogTitle="Use Google's location service?"
        dialogText="Let Google help apps determine location. This means sending anonymous location data to Google, even when no apps are running."
        cancelButtonLabel="Disagree"
        agreeButtonLabel="Agree"
      />
      <FormDialog
        buttonLabel="Dialog Form"
        DialogTitle="User Form"
        DialogContentText="Please fill bellow form"
        cancelButtonLabel="Cancel"
        saveButtonLabel="Save"
        firstName="Enter First Name"
        lastName="Enter Last Name"
      />
      <RadioButtons /> */}
    </div>
  );
};

export default Home2;
