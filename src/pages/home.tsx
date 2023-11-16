import React, { useState } from "react";
import { MSButton } from "../component/button";
import LoadingButtons from "../component/loading-button";
import CheckBoxs from "../component/checkbox";
import Cards from "../component/card";
import Searchs from "../component/search";
import { DialogAlerts, FormDialog } from "../component/dialog";
import Dropdowns from "../component/dropdown";
import IconButtons from "../component/icon-button";
import Inputs from "../component/input";
import StoryList from "../component/story";
import PostTypeSegment from "../component/tabs";
import Textareas from "../component/textarea";


let storydata = [
  { sellerImageUrl: 'https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp', sellerName: 'Name1', count: 1 },
  { sellerImageUrl: 'https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp', sellerName: 'Name2', count: 2 },
  { sellerImageUrl: 'https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp', sellerName: 'Name3', count: 3 },
  { sellerImageUrl: 'https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp', sellerName: 'Name4', count: 4 },
]
const Home2: React.FC = () => {
  const [loading, setLoading] = useState(false);

  const handleClick = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
    }, 2000);
  };
  function handleSearch (e:React.ChangeEvent<HTMLInputElement>):any{
  };
    let dynamicContent="Lizards are a widespread group of squamate reptiles, with over 6,000 species, ranging across all continents except Antarctica"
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
         color="secondary"
         /> */}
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
      <PostTypeSegment />
      <StoryList storydata={storydata} />
    </div>
  );
};

export default Home2;
