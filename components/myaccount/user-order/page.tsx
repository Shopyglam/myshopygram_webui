'use client'
import React from 'react';
import SubHeader from '../../../components/subheader/page';
import { accountOrder } from '../../../core/constant';
import { USER_ORDER_DETAILS } from '../../../core/routes';
import { redirect } from "next/navigation"; 
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Grid from '@mui/material/Grid';
import { useState } from 'react';

const orderDetails = {
    id: '#4844458',
    product: 'Krockers',
    description: 'Black Mat With Boosted Sound',
    size: 32,
    quantity: 2,
    status: 'Delivered',
    deliveryDate: 'Mon, 09 Jan',
    soldBy: 'The Fancy Label',
    deliveryAddress: '12, Level 2, Dewan Center, Jogeshwari West, Mumbai 400102, Maharashtra',
    contact: '9768103825',
    totalPrice: 702.0,
    savings: 797,
  };

const UserOrders = () => {
    const [activeTab, setActiveTab] = useState('allOrders'); // 'allOrders', 'returnsOrders'
    const goToProductDetail = () => {
        redirect(USER_ORDER_DETAILS);
    };

    const onTrackOrderClick = () => {
        console.log("Track Order clicked!");
    }

    return (
        <>
            <SubHeader title={accountOrder} />

            <div className="container mx-auto p-4">
      <div className="flex">
        <div className="w-1/4">
          <ul>
            <li className="cursor-pointer" onClick={() => setActiveTab('allOrders')}>All Order</li>
            <li className="cursor-pointer" onClick={() => setActiveTab('returnsOrders')}>Orders & Returns</li>
            <li className="cursor-pointer" onClick={() => setActiveTab('trackingHistory')}>Tracking History</li>
            <li className="cursor-pointer" onClick={() => setActiveTab('cancelledOrders')}>Cancelled Orders</li>
          </ul>
        </div>
        <div className="w-3/4">
          {activeTab === 'returnsOrders' && (
            <div className="border p-4">
              <div className="flex items-center">
                <img src="/path-to-your-image.jpg" alt="Product" className="w-20 h-20 mr-4" />
                <div>
                  <p>Order {orderDetails.id}</p>
                  <p>{orderDetails.product}</p>
                  <p>{orderDetails.description}</p>
                  <p>Size: {orderDetails.size} Qty: {orderDetails.quantity}</p>
                  <p className="text-green-500">{orderDetails.status}</p>
                  <p>Delivered On {orderDetails.deliveryDate}</p>
                </div>
              </div>
              <div className="mt-4">
                <p>Sold By: {orderDetails.soldBy}</p>
                <p>Delivery Address: {orderDetails.deliveryAddress}</p>
                <p>Contact: {orderDetails.contact}</p>
                <p className="font-bold">Total Price ₹{orderDetails.totalPrice}</p>
                <p>You Saved ₹{orderDetails.savings} On This Item</p>
                <button className="mt-2 px-4 py-2 bg-blue-500 text-white rounded text-sm">Exchange or Return</button>
              </div>
            </div>
          )}
          {/* Add more conditional renders for 'allOrders', 'trackingHistory', 'cancelledOrders' */}
        </div>
      </div>
    </div>
        </>
    );
}

export default UserOrders;
