"use client";
import { useRouter } from 'next/navigation';
import SubHeader from "../../../../Shared/subheader/page";
import { accountAddressList, useIsMobile } from "../../../../../core/constant";
import { USER_ADDRESS_ADD } from "@/core/routes";
import { Card } from '@mui/material';
import { DynamicFabButton } from '@/components/Shared/fabButton/page';
import { AddressListCard } from '@/components/Shared/address-list-card/page';
import { useQuery } from '@apollo/client';
import { Get_All_Address } from '@/graphql/queries/address';
import Skeleton from '@mui/lab/Skeleton';

export default function AddressList() {
    const { loading, error, data } = useQuery(Get_All_Address);
    const router = useRouter();
    const isMobile = useIsMobile();

    function handleRedirect() {
        router.push(USER_ADDRESS_ADD);
    }

    if (loading) {
        return (
            <>
                {isMobile ? (
                    <>
                        <SubHeader title={accountAddressList} />
                        {[...Array(3)].map((_, index) => (
                            <div key={index} className='p-4'>
                                <Card className="">
                                    <div className="text-sm p-4">
                                        <Skeleton variant="text" width="40%" />
                                        <Skeleton variant="text" width="80%" />
                                        <Skeleton variant="text" width="60%" />
                                        <Skeleton variant="text" width="40%" className='mt-3' />
                                    </div>
                                </Card>
                            </div>
                        ))}
                        <div className='fabStyle'>
                            <Skeleton variant="circular" width={56} height={56} />
                        </div>
                    </>
                ) : (
                    <div className="w-2/4 m-auto">
                        <SubHeader title={accountAddressList} />
                        {[...Array(3)].map((_, index) => (
                            <div key={index} className='p-4'>
                                <Card className="">
                                    <div className="text-sm p-4">
                                        <Skeleton variant="text" width="40%" />
                                        <Skeleton variant="text" width="80%" />
                                        <Skeleton variant="text" width="60%" />
                                        <Skeleton variant="text" width="40%" className='mt-3' />
                                    </div>
                                </Card>
                            </div>
                        ))}
                        <div className="border-2 border-solid border-gray-300 msBgGrayColor cursor-pointer my-4">
                            <Skeleton variant="text" width="100%" height={48} />
                        </div>
                    </div>
                )}
            </>
        );
    }

    if (error) {
        return (
            <div className="w-full h-full flex items-center justify-center">
                <p className="text-red-500">Failed to load addresses. Please try again later.</p>
            </div>
        );
    }

    return (
        <>
            {isMobile ? (
                <>
                    <SubHeader title={accountAddressList} />
                    {data?.addresses?.map((item: any, index: any) => (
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
