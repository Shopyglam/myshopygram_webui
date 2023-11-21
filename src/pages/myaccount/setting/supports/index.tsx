import { MSButton } from "../../../../component/button";
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import SubHeader from "../../../../component/subheader";
import { goBack } from "../../../../helpers/utilityFunctions";
import { useState } from "react";
import React from "react";

//className={styles.button}


const Support = () => {
  const [randomNumber, setRandomNumber] = useState('010918');

  const generateRandomNumber = () => {

    const newRandomNumber = Math.floor(100000 + Math.random() * 900000);
    setRandomNumber(newRandomNumber.toString());
  };
  return (
    <div >
      <SubHeader title="Support" onBackClick={goBack}/>
      <div className="text-center">
        <h4 className="text-center font-semibold my-4">Generate Your Token here:</h4>
        <MSButton
          text="Click To Generate Token"
          color="msSecondaryBgColor"
          size="medium"
          onClick={generateRandomNumber}
        />
        <h1 className="mt-8 underline font-semibold">{randomNumber}</h1>
      </div>

      <div className="p-2 mt-16 text-gray-500 text-center">
        <h3>Terms Of Use</h3>
        <List >
          <ListItem>
            Admin Support is a feature that allows Shopygram users to request
            assistance from the site's administrators in posting and uploading
            products.
          </ListItem>
          <ListItem>
            Users must apply for the feature to gain access to it. Once they
            apply, a security pin is generated for them, do share with varified
            Shopygram team,our backend customer service executive will call you
            for the code.
          </ListItem>
          <ListItem>
            The security pin is designed to protect the user's account from
            unauthorized access by ensuring that only authorized users can use
            the feature.
          </ListItem>
          <ListItem>
            Admin Support ensures that users receive quality assistance from the
            Shopygram administrators, who are trained to help users navigate the
            site and optimize their product listings.
          </ListItem>
          <ListItem>
            In summary, Admin Support is a valuable addition to the Shopygram
            platform, as it enables users to receive expert assistance in
            posting and uploading products , while also ensuring the security of
            their account.
          </ListItem>
        </List>
      </div>
      </div>
  );
};
export default Support;
