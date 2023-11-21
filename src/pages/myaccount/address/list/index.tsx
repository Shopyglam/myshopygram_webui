import React from "react";
import Cards from "../../../../component/card";
import SubHeader from "../../../../component/subheader";
import { DynamicFabButton } from "../../../../component/fabButton";
import AddIcon from '@mui/icons-material/Add';
export default function AddressList(){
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
    return(
        <>
        <SubHeader title="Address List"/>
        <Cards  content={listOfAddress} action="Edit" FlatNo="FlatNo" Contact="Contact"  />
        <DynamicFabButton iconName={<AddIcon/>} color="msSecondaryBgColor" className="fabStyle" />
        </>
    )
}