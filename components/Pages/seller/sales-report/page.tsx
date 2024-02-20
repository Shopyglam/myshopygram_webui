"use client";
import { useEffect, useState } from "react";
import {
  Card,
  CardContent,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
} from "@mui/material";

const SalesReport = () => {
  const salesData = [
    { id: 1, label: "Today's", value: "₹ 0", color:'#b88675' },
    { id: 2, label: "Weekly", value: "₹ 0", color:'red'},
    { id: 3, label: "Monthly", value: "₹ 1841", color:'pink'},
    { id: 4, label: "Annual", value: "₹ 2257", color:'red'},
    { id: 5, label: "Sales", },
    { id: 6, label: "Returns",}
  ];

  const tableData = [
    {
      id: 1,
      orderNumber: "7843-111681-3569",
      date: "19 Jan 24",
      amount: "₹297.00",
    },
    {
      id: 2,
      orderNumber: "7843-624369-9958",
      date: "17 Jan 24",
      amount: "₹554.00",
    },
    {
      id: 3,
      orderNumber: "7843-651953-3029",
      date: "17 Jan 24",
      amount: "₹416.00",
    },
  ];

  return (
    <div className="p-4">
      <div className="flex">
        <ChevronLeftIcon className="text-gray-600" />
        <h1 className="font-semibold fs-20">Sales Report</h1>
        <div className="flex items-center space-x-2 float-right">
          <DownloadIcon className="text-gray-600" />
          <MoreVerticalIcon className="text-gray-600" />
        </div>
      </div>
      <div className="mt-4 grid grid-cols-2 gap-4">
        {salesData.map((item) => (
          <Card
            key={item.id}
            className={`bg-${
              item?.color }`}
          >
            <CardContent>
              <div className="text-center">
                <p className="text-2xl font-bold">{item?.value}</p>
                <p className="text-sm">{item?.label}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
      {/* <div className="mt-4 flex justify-between border-t border-b py-2">
        <h2 className="text-lg font-semibold">Sales</h2>
        <h2 className="text-lg font-semibold">Returns</h2>
      </div> */}
      <Table className={`w-full}`}>
        <TableHead>
          <TableRow className="text-center">
            <TableCell className="fs-16">Order Number</TableCell>
            <TableCell className="fs-16">Date</TableCell>
            <TableCell className="fs-16">Amount</TableCell>
          </TableRow>
        </TableHead>
        <TableBody className="w-full">
          {tableData.map((row) => (
            <TableRow key={row.id}>
              <TableCell className="fs-16">{row.orderNumber}</TableCell>
              <TableCell className="fs-16">{row.date}</TableCell>
              <TableCell className="fs-16">{row.amount}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};

function ChevronLeftIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m15 18-6-6 6-6" />
    </svg>
  );
}

function DownloadIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1="12" x2="12" y1="15" y2="3" />
    </svg>
  );
}

function MoreVerticalIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="1" />
      <circle cx="12" cy="5" r="1" />
      <circle cx="12" cy="19" r="1" />
    </svg>
  );
}

export default SalesReport;
