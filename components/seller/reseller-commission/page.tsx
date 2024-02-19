"use client"

import { useState } from "react";

export default function ResellerCommission() {
  const [commissions, setCommissions] = useState([
    { orderNumber: '7843-111681-3569', date: '19 Jan 24', commission: '₹297.00' },
    { orderNumber: '7843-624369-9958', date: '17 Jan 24', commission: '₹554.00' },
    { orderNumber: '7843-651953-3029', date: '17 Jan 24', commission: '₹416.00' },
  ]);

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
    <div className="flex flex-col items-center justify-center">
      <div className="flex justify-between w-full pb-2 border-b">
        <span className="text-sm font-semibold fs-16">Order#</span>
        <span className="text-sm font-semibold fs-16">Date</span>
        <span className="text-sm font-semibold fs-16">Commission</span>
        <span className="text-sm font-semibold fs-16">Commission</span>
      </div>

      <div className="w-full">
        {commissions.map((commission, index) => (
          <div key={index} className="flex justify-between w-full pb-2 border-b">
            <span className="fs-16">{commission.orderNumber}</span>
            <span className="fs-16">{commission.date}</span>
            <span className="fs-16">{commission.commission}</span>
            <span className="fs-16">{commission.commission}</span>
          </div>
        ))}
      </div>
    </div>
  </div>
  );
  }
  
  