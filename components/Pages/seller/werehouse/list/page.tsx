'use client'
import { AddressListCard } from "@/components/Shared/address-list-card/page";
import SubHeader from "@/components/Shared/subheader/page";
import { DynamicFabButton } from "@/components/Shared/fabButton/page";
import Router from "next/router";
import { pickupAddressList } from "../../../../../core/constant";
import { PlusIcon } from "@/components/Shared/MUI-icons/page";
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