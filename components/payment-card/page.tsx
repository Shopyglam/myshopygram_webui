'use client';
import React from "react";
import { Card, CardContent } from "@mui/material";

interface PaymentCardData {
  text?: string;
  onClick?: () => void;
  className?: string;
}

export default function PaymentCard({
  text = "payment",
  onClick = () => {},
  className = "",
}: PaymentCardData) {
  return (
    <>
      <Card onClick={onClick} className={`${className} mt-2`}>
        <CardContent>
          <div className="inline-flex">{text}</div>
          <span className="float-right fs-22">+</span>
        </CardContent>
      </Card>
    </>
  );
}
