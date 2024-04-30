"use client"
import { useRouter } from 'next/navigation';
import SubHeader from "../../../../Shared/subheader/page";
import { accountAddressList, useIsMobile } from "../../../../../core/constant";
import { USER_ADDRESS_ADD } from "@/core/routes";
import { Card } from '@mui/material';
import { DynamicFabButton } from '@/components/Shared/fabButton/page';
import { AddressListCard } from '@/components/Shared/address-list-card/page';
// import {Get_All_Address} from '@/graphql/queries'
import { useQuery } from '@apollo/client';
import { Get_All_Address } from '@/graphql/queries/address';

export default function AddressList() {
    const { loading, error, data } = useQuery(Get_All_Address);
    console.log(data?.addresses);
    
    const router = useRouter();
    const isMobile = useIsMobile();

    function handleRedirect() {
        router.push(USER_ADDRESS_ADD);
    }

    // let listOfAddress = [
    //     {
    //         "address": {
    //             "street": "123 Main Street",
    //             "city": "Cityville",
    //             "state": "Stateville",
    //             "postalCode": "12345",
    //             "country": "Country",
    //             "Contact": "7028695046"
    //         }
    //     },
    //     {
    //         "address": {
    //             "street": "123 Main Street",
    //             "city": "Cityville",
    //             "state": "Stateville",
    //             "postalCode": "12346",
    //             "country": "Countryland",
    //             "Contact": "7028695046"
    //         }
    //     },
    // ]

    return (
        <>
            {isMobile ? (
                <>
                    <SubHeader title={accountAddressList} />
                    {data?.addresses?.map((item:any, index:any) => (
                        <div key={item?.pincode} className='p-4'>
                            <Card className="">
                                <div className="text-sm p-4">
                                    <div className="font-semibold">Work</div>
                                    <div>{`${item?.road}, ${item?.city}, ${item?.area}, ${item?.pincode}`}</div>
                                    <div className='mt-3'> <span className="font-semibold">Contact : </span> {item?.phoneNo}</div>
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
                    <AddressListCard content={data?.addresses} action="Change" Contact="Contact" />
                    <div className="border-2 border-solid border-gray-300 msBgGrayColor cursor-pointer my-4"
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

