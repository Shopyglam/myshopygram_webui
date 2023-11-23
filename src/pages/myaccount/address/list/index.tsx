// import React from "react";
import Cards from "../../../../component/card";
import SubHeader from "../../../../component/subheader";
import { DynamicFabButton } from "../../../../component/fabButton";
import AddIcon from '@mui/icons-material/Add';
import Router from "next/router";
export default function AddressList(){
  function handleRediret (){
    Router.push('/myaccount/address');
  }
    let listOfAddress=[
 {
        "address": {
          "street": "123 Main Street",
          "city": "Cityville",
          "state": "Stateville",
          "postalCode": "12345",
          "country": "Countryland",
          "Contact" : "7028695046"
        }
      },
      {
        "address": {
          "street": "123 Main Street",
          "city": "Cityville",
          "state": "Stateville",
          "postalCode": "12346",
          "country": "Countryland",
          "Contact" : "7028695046"
        }
      },
      {
        "address": {
          "street": "123 Main Street",
          "city": "Cityville",
          "state": "Stateville",
          "postalCode": "12347",
          "country": "Countryland",
          "Contact" : "7028695046"
        }
      },
      {
        "address": {
          "street": "123 Main Street",
          "city": "Cityville",
          "state": "Stateville",
          "postalCode": "12348",
          "country": "Countryland",
          "Contact" : "7028695046"
        }
      },
      {
        "address": {
          "street": "123 Main Street",
          "city": "Cityville",
          "state": "Stateville",
          "postalCode": "12349",
          "country": "Countryland",
          "Contact" : "7028695046"
        }
      },
    ]
    const handleBackClick = () => {
      Router.back();
    };
    return(
        <>
        <SubHeader title="Address List" onBackClick={handleBackClick}/>
        <Cards  content={listOfAddress} action="Edit" FlatNo="FlatNo" Contact="Contact"  />
        <DynamicFabButton iconName={<AddIcon/>} color="msSecondaryBgColor" className="fabStyle" onClick={handleRediret}/>
        </>
    )
}