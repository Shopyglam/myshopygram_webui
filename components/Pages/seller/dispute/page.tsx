"use client";
import dynamic from "next/dynamic";
import { dispute, useIsMobile } from "../../../../core/constant";
const ManageProductCard = dynamic(
  () => import("../../../Shared/manageProductCard/page"),
  { ssr: false }
);
const TabsButton = dynamic(() => import("../../../Shared/tabs/page"), {
  ssr: false,
});
const SubHeader = dynamic(() => import("../../../Shared/subheader/page"), {
  ssr: false,
});
import Layouts from "@/components/Pages/seller/Layouts";
import WebSubHeader from "@/components/Shared/webSubHeader/page";
import { MSButton } from "@/components/Shared/button/page";
import { Skeleton } from "@mui/material";

export const ManageProducts = () => {
  let disputeTabs = ["In-Process", "Resolved", "Rejected"];
  const isMobile = useIsMobile();
//skeleton
  // if (disputeTabs) {
  //   return (
  //     <>
  //       <div className="grid grid-cols-2 gap-4">
  //         {[1, 2].map((item) => (
  //           <div key={item} className="rounded-lg p-4 shadow inline-block space-x-2 w-full px-4">
  //             <div className="flex">
  //               <Skeleton height={80} width={80} className="rounded mr-4" />
  //               <div>
  //                 <Skeleton width={150} />
  //                 <Skeleton width={200} />
  //                 <Skeleton width={100} />
  //                 <Skeleton width={250} />
  //               </div>
  //             </div>
  //             <div className="flex mt-4 space-x-4">
  //               <Skeleton width={100} />
  //             </div>
  //             <hr className="my-2" />
  //             <Skeleton width={100} />
  //           </div>
  //         ))}
  //       </div>
  //     </>
  //   );
  // }
  
  return (
    <Layouts>
      <div>
        {!isMobile ? (
          <WebSubHeader title={dispute} />
        ) : (
          <SubHeader title={dispute} />
        )}
        <div className="my-4">
          <div className=" rounded-lg p-4 shadow inline-block space-x-2 w-full sm:w-1/2 md:w-1/2 lg:w-1/2 xl:w-1/2 px-4">
            <div className="flex">
              <img
                alt="Product"
                className="rounded mr-4"
                height="80"
                src="https://prod-shopy-assets.s3.ap-south-1.amazonaws.com/products/5_17012485214871_shopygram_image.webp"
                style={{
                  aspectRatio: "80/80",
                  objectFit: "cover",
                }}
                width="80"
              />
              <div>
                <h3 className="text-sm">
                  {" "}
                  Date :<span className="text-gray-600">Date : 02-26-2024</span>
                </h3>
                <h3 className="text-sm">
                  Order No :{" "}
                  <span className="text-gray-600">
                    {" "}
                    Order No : 7841-454895-5569{" "}
                  </span>
                </h3>
                <h3 className="text-sm">
                  SKU ID : <span className="text-gray-600"> 4844458458</span>
                </h3>
                <p className="text-sm">
                  Customer reason : <span className="text-gray-600">Fraud</span>{" "}
                </p>
              </div>
            </div>

            <div className="flex mt-4 space-x-4">
              <h3 className="text-sm">
                Status :{" "}
                <span className="text-gray-600">Defective item Received</span>
              </h3>
            </div>
            <hr className="my-2" />
            <h3 className="text-sm">
              Action : <span className="text-green-400">In process</span>{" "}
            </h3>
          </div>
        </div>
      </div>
    </Layouts>
  );
};

export default ManageProducts;
