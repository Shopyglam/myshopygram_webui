"use client"
import { useRouter } from 'next/navigation';
import { AddressListCard } from "../../../../components/address-list-card/page";
import SubHeader from "../../../../components/subheader/page";
import { accountAddressList } from "../../../../core/constant";
import { USER_ADDRESS_ADD } from "@/core/routes";
import { Card, useMediaQuery } from '@mui/material';
import { DynamicFabButton } from '@/components/fabButton/page';

export default function AddressList() {
    const router = useRouter();
    const isMobile = useMediaQuery('(max-width:767px)');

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
        <>
            {isMobile ? (
                <>
                    <SubHeader title={accountAddressList} />
                    {listOfAddress.map((item, index) => (
                        <div key={index} className='p-4'>
                            <Card className="">
                                <div className="text-sm p-4">
                                    <div className="font-semibold">Work</div>
                                    <div>{`${item.address.street}, ${item.address.city}, ${item.address.state}, ${item.address.postalCode}`}</div>
                                    <div className='mt-3'> <span className="font-semibold">Contact : </span> {item.address.Contact}</div>
                                </div>
                                <hr />
                                <p className='p-2 text-center font-semibold fs-14 cursor-pointer'>Edit</p>
                            </Card>
                        </div>
                    ))}
                    <div className='fabStyle' onClick={handleRedirect}>
                        <DynamicFabButton
                            color='msSecondaryBgColor'
                        />
                    </div>

                </>
            ) : (
                <div className="w-2/4 m-auto">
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
            )}
        </>
    );
}

