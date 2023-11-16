import React, { useState } from "react";
import { MSButton } from "../component/button";
import LoadingButtons from "../component/loading-button";
import CheckBoxs from "../component/checkbox";
import Cards from "../component/card";
import Searchs from "../component/search";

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
      <LoadingButtons disabled={loading} onClick={handleClick} size="large" text="Click Me" loderSize={25} />
      <MSButton text="Fareed" />
      <CheckBoxs label={"CheckBox"} size="small" />
      <Cards className='w-52' variant="body2" color="secondary" content={dynamicContent}/>
      <Searchs onChange={handleSearch} className="rounded-full w-full p-2" size="small" text="Search..." position="start"/>
    </div>
  );
};

export default Home2;
