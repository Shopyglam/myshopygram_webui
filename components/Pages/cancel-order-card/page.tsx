'use client';
import { Card, CardContent, CardHeader } from "@mui/material";
import React from "react";
import Dropdowns from "../../Shared/dropdown/page";
import { MSButton } from "../../Shared/button/page";

let reasonDATA = [
  "DFFDGHFG",
  "GDYRTUT",
  "SDFGDFBGFGN",
  "ERTRUOUIO",
  "OIUOIEJRF",
];

export default function CancelOrderCard({ orderId = " #4844458" }) {
  return (
    <>
      <Card>
        <CardContent>
          <h1 className="font-bold mx-2 mb-3">Cancel Order {orderId}</h1>
          <p className="mb-2">Reason For Cancellation</p>
          <Dropdowns
            labelName="Select Reason"
            options={reasonDATA}
            className="mb-3"
          />
          <MSButton
            color="msSecondaryBgColor"
            text="Cancel Order"
            className="w-full"
          />
        </CardContent>
      </Card>
    </>
  );
}
