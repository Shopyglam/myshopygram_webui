"use client";
import React from "react";
import SubHeader from "../../../Shared/subheader/page";
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import { payments, useIsMobile } from "../../../../core/constant";
import style from "./style.module.css";
import Layouts from "@/components/Pages/seller/Layouts";
import WebSubHeader from "@/components/Shared/webSubHeader/page";
import { Skeleton } from "@mui/material";
const goToOrderDetail = () => {};

const SellerPayment = () => {
  const isMobile = useIsMobile();
  const paymentsData = [
    {
      date: "28 Oct 23",
      type: "Earning",
      transactionId: "13730551",
      order: "7125-689229-6238",
      amount: "11.00",
      paymentStatus: 1,
    },
    {
      date: "28 Oct 23",
      type: "Earning",
      transactionId: "13730551",
      order: "7125-689229-6238",
      amount: "67.00",
      paymentStatus: 2,
    },
    {
      date: "28 Oct 23",
      type: "Earning",
      transactionId: "13730551",
      order: "7125-689229-6238",
      amount: "11.00",
      paymentStatus: 1,
    },
    {
      date: "28 Oct 23",
      type: "Earning",
      transactionId: "13730551",
      order: "7125-689229-6238",
      amount: "51.00",
      paymentStatus: 2,
    },
    {
      date: "28 Oct 23",
      type: "Earning",
      transactionId: "13730551",
      order: "7125-689229-6238",
      amount: "11.00",
      paymentStatus: 1,
    },
    {
      date: "28 Oct 23",
      type: "Earning",
      transactionId: "13730551",
      order: "7125-689229-6238",
      amount: "22.00",
      paymentStatus: 2,
    },
  ];
//   skeleton
//   if (paymentsData) {
//     return (
//       <>
//         <Box sx={{ width: "100%" }}>
//           {/* Tabs skeleton */}
//           <Box sx={{ display: "flex", mb: 2 }}>
//             <Skeleton
//               variant="rectangular"
//               width={100}
//               height={40}
//               sx={{ mr: 2 }}
//             />
//             <Skeleton
//               variant="rectangular"
//               width={100}
//               height={40}
//               sx={{ mr: 2 }}
//             />
//             <Skeleton variant="rectangular" width={100} height={40} />
//           </Box>

//           {/* Table headers skeleton */}
//           <Grid container spacing={2}>
//             <Grid item xs>
//               <Skeleton variant="text" />
//             </Grid>
//             <Grid item xs>
//               <Skeleton variant="text" />
//             </Grid>
//             <Grid item xs>
//               <Skeleton variant="text" />
//             </Grid>
//             <Grid item xs>
//               <Skeleton variant="text" />
//             </Grid>
//             <Grid item xs>
//               <Skeleton variant="text" />
//             </Grid>
//             <Grid item xs>
//               <Skeleton variant="text" />
//             </Grid>
//           </Grid>

//           {/* Table rows skeleton */}
//           {[...Array(6)].map((_, index) => (
//             <Grid container spacing={2} key={index} sx={{ mt: 2 }}>
//               <Grid item xs>
//                 <Skeleton variant="rectangular" height={20} />
//               </Grid>
//               <Grid item xs>
//                 <Skeleton variant="rectangular" height={20} />
//               </Grid>
//               <Grid item xs>
//                 <Skeleton variant="rectangular" height={20} />
//               </Grid>
//               <Grid item xs>
//                 <Skeleton variant="rectangular" height={20} />
//               </Grid>
//               <Grid item xs>
//                 <Skeleton variant="rectangular" height={20} />
//               </Grid>
//               <Grid item xs>
//                 <Skeleton variant="rectangular" height={20} />
//               </Grid>
//             </Grid>
//           ))}
//         </Box>
//       </>
//     );
//   }

  return (
    <Layouts>
      {!isMobile ? (
        <WebSubHeader title={payments} />
      ) : (
        <SubHeader title={payments} />
      )}
      <div className={`border my-5 rounded-lg ${style.paymentData}`}>
        <div className="fs-14 p-5">
          <div className="bgBlushPink">
            <Box sx={{ flexGrow: 1 }}>
              <Grid container className="py-2 px-8 leading-7 ">
                <Grid item xs={8}>
                  <p>Linked Bank Account</p>
                  <strong className="fs-14">A/C - 99999999999999</strong>
                </Grid>
                <Grid item xs={4} className="text-end">
                  <strong className="mr-2 fs-15">&#8377; 0.000</strong>
                  <p className="fs-14">Balance Amount</p>
                </Grid>
              </Grid>
            </Box>
          </div>
          <p className="font-semibold px-8 pt-8 pb-4 fs-15">Payments History</p>
          <hr className="msLightGrayColor" />

          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Sr.No</TableCell>
                <TableCell>Date</TableCell>
                <TableCell>Order</TableCell>
                <TableCell>Transaction ID</TableCell>
                <TableCell>Type</TableCell>
                <TableCell>Amount</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {paymentsData?.map((payment: any, index: any) => (
                <TableRow key={index}>
                  <TableCell className="border-none">{index + 1}</TableCell>
                  <TableCell className="border-none">{payment.date}</TableCell>
                  <TableCell className="border-none">{payment.order}</TableCell>
                  <TableCell className="border-none">
                    {payment.transactionId}
                  </TableCell>
                  <TableCell className="border-none">{payment.type}</TableCell>
                  <TableCell className="border-none">
                    &#8377; {payment.amount}
                    {payment.paymentStatus === 1 ? (
                      <span className="text-[#82B096]">&nbsp;Cr</span>
                    ) : (
                      <span className="text-red-600">&nbsp;Dr</span>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </div>
    </Layouts>
  );
};

export default SellerPayment;
