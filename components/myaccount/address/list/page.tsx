"use client"
import { useRouter } from 'next/navigation';
import { AddressListCard } from "../../../../components/address-list-card/page";
import SubHeader from "../../../../components/subheader/page";
import { accountAddressList } from "../../../../core/constant";
import { USER_ADDRESS_ADD } from "@/core/routes";
import { FooterPage } from '@/components/footer-page/page';

export default function AddressList() {
    const router = useRouter();

    function handleRedirect() {
        router.push(USER_ADDRESS_ADD);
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
    ]
    return (
        <div>
            <div className="w-2/3 m-auto">
                <SubHeader title={accountAddressList} />
                <AddressListCard content={listOfAddress} action="Change" Contact="Contact" />
                <div className="border-2 border-solid border-gray-300 msBgGrayColor cursor-pointer"
                    onClick={handleRedirect}
                >
                    <p className="fs-20 font-bold mx-4 my-2">
                        + Add New Address
                    </p>
                </div>
            </div>
            <div className="mt-20 w-11/12 m-auto">
                <FooterPage />
            </div>
        </div>
    )
}