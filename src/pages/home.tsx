import { MSButton } from "../component/button";
import Cards from "../component/card";
import CheckBoxs from "../component/checkbox";
import { DialogAlerts } from "../component/dialog";
import Dropdowns from "../component/dropdown";
import IconButtons from "../component/icon-button";
import Inputs from "../component/input";
import StoryList from "../component/story";
import PostTypeSegment from "../component/tabs";
import Textareas from "../component/textarea";
import Header from "../shared/header"


let storydata = [
  { sellerImageUrl: 'https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp', sellerName: 'Name1', count: 1 },
  { sellerImageUrl: 'https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp', sellerName: 'Name2', count: 2 },
  { sellerImageUrl: 'https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp', sellerName: 'Name3', count: 3 },
  { sellerImageUrl: 'https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp', sellerName: 'Name4', count: 4 },
]
const Home2: React.FC = () => {
  return (
    <div className="top">
      Home Page working!!
      {/* <Inputs placeholder="name" width="100%" label="name" /> */}
      {/* <MSButton
        size="small"
        variant="contained"
        color="primary" text={"Button"} onClick={() => { }}  /> */}
      {/* <MSButton />
        <CheckBoxs
         label={"CheckBox"}
        //  color="secondary"
         />
      {/* <ButtonGroups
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
        label="Tags" /> */}
      {/* <RadioButtons /> */}
    </div>
  );
};

export default Home2;
