import React, { useState } from "react";
import { MSButton } from "../component/button";
import LoadingButtons from "../component/loading-button";
import CheckBoxs from "../component/checkbox";
import Cards from "../component/card";

const Home2: React.FC = () => {
  const [loading, setLoading] = useState(false);

  const handleClick = () => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
    }, 2000);
  };

  return (
    <div className="top">
      Home Page working!!
      <LoadingButtons disabled={loading} onClick={handleClick} size="large" text="Click Me" loderSize={25} />
      <MSButton text="Fareed" />
      <CheckBoxs label={"CheckBox"} size="small" />
      <Cards className='w-52' variant="body2" color="secondary"/>
    </div>
  );
};

export default Home2;
