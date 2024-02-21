"use client"

import { Table, TableBody, TableCell, TableHead, TableRow } from "@mui/material";

export default function ResellerCommission() {
  const commissions = [
    { orderNumber: '7843-111681-3569', date: '19 Jan 24', commission: '₹297.00' },
    { orderNumber: '7843-624369-9958', date: '17 Jan 24', commission: '₹554.00' },
    { orderNumber: '7843-651953-3029', date: '17 Jan 24', commission: '₹416.00' },
  ];

  const totalCommission = commissions.reduce((acc, commission) => acc + parseFloat(commission.commission.replace('₹', '')), 0);

  return (
    <div className="bg-white p-6">
    <div className="flex items-center justify-between border-b pb-4">
      <h1 className="text-xl font-semibold">Affiliate Commission</h1>
      <span className="text-xl font-semibold">₹{totalCommission.toFixed(2)}</span>
    </div>
    <div className="mt-4 mb-6">
      <h2 className="text-lg font-medium">Total Commissions</h2>
    </div>
    <Table className={`w-full}`}>
        <TableHead>
          <TableRow className="text-center">
            <TableCell className="fs-16">Order Number</TableCell>
            <TableCell className="fs-16">Date</TableCell>
            <TableCell className="fs-16">Amount</TableCell>
          </TableRow>
        </TableHead>
        <TableBody className="w-full">
          {commissions.map((commission, index)=>(
            <TableRow key={index}>
              <TableCell className="fs-16">{commission.orderNumber}</TableCell>
              <TableCell className="fs-16">{commission.date}</TableCell>
              <TableCell className="fs-16">{commission.commission}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
  </div>
  );
  }
  
  