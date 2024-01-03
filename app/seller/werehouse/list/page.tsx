// import React from "react";
import AddressListCard from "../../../../component/address-list-card";
import SubHeader from "../../../../component/subheader";
import { DynamicFabButton } from "../../../../component/fabButton";
import Router from "next/router";
import { pickupAddressList } from "../../../../core/constant";
import {PlusIcon} from "../../../../component/MUI-icons";
export default function PickAddressList(){
  function handleRediret (){
    Router.push('/seller/werehouse');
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
        <SubHeader title={pickupAddressList}/>
        <AddressListCard  content={listOfAddress} FlatNo="FlatNo" Contact="Contact"  />
        <DynamicFabButton iconName={<PlusIcon/>} color="msSecondaryBgColor" className="fabStyle" onClick={handleRediret}/>
        </>
    )
}