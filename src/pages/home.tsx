import AutoCompletes from "../component/AutoComplete";
import Button from "../component/Button";
import ButtonGroups from "../component/ButtonGroup";
import Cards from "../component/Card";
import CheckBoxs from "../component/Checkbox";
import Dropdowns from "../component/Dropdown";
import IconButtons from "../component/Icon-Button";
import Inputs from "../component/Input";
import Textareas from "../component/Textarea";
import Header from "../shared/header";
const Home2: React.FC = () => {
  return (
    <div>
      Home Page working!!
      <Header />
      <Inputs placeholder="name" width="100%" label="name" />
      <Button
        size="sm"
        variant="contained"
        color="dark"
        radius="10px"
        icon=""
        name="submit"
      />
      <IconButtons size="sm" ariaLabel="delete" fontSize="" iconName="" />
      <ButtonGroups
        variant="contained"
        ariaLabel="outlined primary button group"
        size=""
        color=""
        orientation=""
      />
      <Textareas />
      <Dropdowns />
      <AutoCompletes />
      <CheckBoxs />
      <Cards />
    </div>
  );
};

export default Home2;
