'use client';
import React from "react";
import { Card, CardContent } from "@mui/material";

interface PaymentCardData {
  text?: string;
  onClick?: () => void;
  className?: string;
  icon?:any;
}

export default function PaymentCard({
  text = "payment",
  onClick = () => {},
  className = "",
  icon=""
}: PaymentCardData) {
  return (
    <>
<Card onClick={onClick} className={`${className} mt-4`} >
  <CardContent style={{ display: 'flex', alignItems: 'center' }} className="cursor-pointer">
    <img src={icon} alt="payment-Icon" className="mr-4" />
    <div className="inline-flex">{text}</div>
    <span className="fs-22 ml-auto">+</span>
  </CardContent>
</Card>


    </>
  );
}
