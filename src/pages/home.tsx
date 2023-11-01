import { useState } from "react";
import {MSButton} from "../component/button";
import Cards from "../component/card";
import CheckBoxs from "../component/checkbox";
import { DialogAlerts, FormDialog } from "../component/dialog";
import Dropdowns from "../component/dropdown";
import IconButtons from "../component/icon-button";
import Inputs from "../component/input";
import Textareas from "../component/textarea";
import Header from "../shared/header"

const options = ['Option 1', 'Option 2', 'Option 3'];
const Home2: React.FC = () => {
  const [selectedOption, setSelectedOption] = useState(options[0]);
  const handleOptionChange = (newOption: string) => {
    setSelectedOption(newOption);
  };
  return (
    <div  className="top">
      Home Page working!!
      {/* <Inputs placeholder="name" width="100%" label="name" /> */}
      {/* <MSButton
        size="small"
        variant="contained"
        color="primary" text={"Button"} onClick={() => { }}  /> */}
        <MSButton text="Fareed"/>
        <CheckBoxs
         label={"CheckBox"}
        //  color="secondary"
        size="small"

         />
      {/* <IconButtons size="sm" ariaLabel="delete" fontSize="" iconName="" />
      <ButtonGroups
        variant="contained"
        ariaLabel="outlined primary button group"
        size=""
        color=""
        orientation=""
      /> */}
     <Dropdowns options={options} selectedOption={selectedOption} onOptionChange={handleOptionChange} labelId="demo-simple-select-label" size="medium"/>
      {/* <Textareas />
      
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