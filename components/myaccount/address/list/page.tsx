'use client'
import { AddressListCard } from "../../../../components/address-list-card/page";
import SubHeader from "../../../../components/subheader/page";
import { DynamicFabButton } from "../../../../components/fabButton/page";
import Router from "next/navigation";
import { accountAddressList } from "../../../../core/constant";
import { PlusIcon } from "../../../../components/MUI-icons/page";
import { Metadata } from "next";


export default function AddressList() {
    function handleRediret() {
        // Router.push('/myaccount/address');
    }
    let listOfAddress = [
        {
            "address": {
                "street": "123 Main Street",
                "city": "Cityville",
                "state": "Stateville",
                "postalCode": "12345",
                "country": "Countryland",
                "Contact": "7028695046"
            }
        },
        {
            "address": {
                "street": "123 Main Street",
                "city": "Cityville",
                "state": "Stateville",
                "postalCode": "12346",
                "country": "Countryland",
                "Contact": "7028695046"
            }
        },
        {
            "address": {
                "street": "123 Main Street",
                "city": "Cityville",
                "state": "Stateville",
                "postalCode": "12347",
                "country": "Countryland",
                "Contact": "7028695046"
            }
        },
        {
            "address": {
                "street": "123 Main Street",
                "city": "Cityville",
                "state": "Stateville",
                "postalCode": "12348",
                "country": "Countryland",
                "Contact": "7028695046"
            }
        },
        {
            "address": {
                "street": "123 Main Street",
                "city": "Cityville",
                "state": "Stateville",
                "postalCode": "12349",
                "country": "Countryland",
                "Contact": "7028695046"
            }
        },
    ]
    return (
        <>
            <SubHeader title={accountAddressList} />
            <AddressListCard content={listOfAddress} action="Edit" FlatNo="FlatNo" Contact="Contact" />
            <DynamicFabButton iconName={<PlusIcon />} color="msSecondaryBgColor" className="fabStyle"
                onClick={handleRediret}
            />
        </>
    )
}