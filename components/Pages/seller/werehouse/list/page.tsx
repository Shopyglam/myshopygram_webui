'use client'
import { AddressListCard } from "@/components/Shared/address-list-card/page";
import SubHeader from "@/components/Shared/subheader/page";
import { DynamicFabButton } from "@/components/Shared/fabButton/page";
import Router from "next/router";
import { pickupAddressList } from "../../../../../core/constant";
import { PlusIcon } from "@/components/Shared/MUI-icons/page";
import { useIsMobile } from "../../../../../core/constant";
import { Card, Skeleton } from "@mui/material";
export default function PickAddressList(){
  const isMobile = useIsMobile();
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

    if (listOfAddress) {
      return (
          <>
              {isMobile ? (
                  <>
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

  // if (error) {
  //     return (
  //         <div className="w-full h-full flex items-center justify-center">
  //             <p className="text-red-500">Failed to load addresses. Please try again later.</p>
  //         </div>
  //     );
  // }
    return(
        <>
        <SubHeader title={pickupAddressList}/>
        <AddressListCard  content={listOfAddress} FlatNo="FlatNo" Contact="Contact"  />
        <DynamicFabButton iconName={<PlusIcon/>} color="msSecondaryBgColor" className="fabStyle" onClick={handleRediret}/>
        </>
    )
}