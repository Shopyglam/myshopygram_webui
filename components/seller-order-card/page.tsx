import { Badge, Button } from '@mui/material';
import React from 'react';

interface OrderCardProps {
  orderNumber?: string;
  status?: string;
  date?: string;
  productName?: string;
  styleNo?: string;
  size?: string;
  quantity?: number;
  price?: number;
  discount?: number;
  carrier?: string;
  imageUrl?: string;
  expiresBy?: string;
}

const OrderCard: React.FC<OrderCardProps> = ({
  orderNumber,
  status,
  date,
  productName,
  styleNo,
  size,
  quantity,
  price,
  discount,
  carrier,
  imageUrl,
  expiresBy,
}) => {
  return (
    <div className="mx-auto bg-white rounded-lg border shadow-md">
      <div className="p-4 border-b">
        <div className="flex justify-between items-center mb-4">
          <h5 className="text-lg font-bold">Order #: {orderNumber}</h5>
          <Badge>{status}</Badge>
        </div>
        <div className="flex">
          <img
            alt={productName}
            className="rounded-md"
            height="100"
            src={imageUrl}
            style={{
              aspectRatio: "100/100",
              objectFit: "cover",
            }}
            width="100"
          />
          <div className="ml-4">
            <p className="text-sm">DATE: {date}</p>
            <p className="font-bold">{productName}</p>
            <p className="text-sm">STYLE NO: {styleNo}</p>
            <p className="text-sm">SIZE: {size}</p>
            <p className="text-sm inline">QTY: {quantity}</p>
            <p className="text-sm font-bold">
              ₹{price} <span className="line-through text-gray-500">₹1,999</span> {discount}% off
            </p>
            <p className="text-sm">CARRIER: {carrier}</p>
          </div>
          <div className="flex flex-col justify-between ml-auto">
            {/* Add icons or other dynamic content here */}
          </div>
        </div>
      </div>
      <div className="flex justify-between items-center p-4">
        <p className="text-sm">Expires By: {expiresBy}</p>
        <Button>{status}</Button>
      </div>
    </div>
  );
};

export default OrderCard;
