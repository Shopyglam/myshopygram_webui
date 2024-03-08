"use client"
import React, { useCallback } from 'react';
import SubHeader from '../../../Shared/subheader/page';
import { accountOrder, useIsMobile } from '../../../../core/constant';
import { USER_ORDER_DETAILS } from '../../../../core/routes';
import { useRouter } from "next/navigation";
import style from './style.module.css';
import { Avatar, Badge, Table, TableBody, TableHead, TableCell, TableRow } from '@mui/material';
import { MSButton } from '@/components/Shared/button/page';

interface Order {
  id: number;
  orderId: string;
  productImg: string;
  product: string;
  price: string;
  size: number;
  quantity: number;
  subtotal: string;
  status: string;
  date: string;
  brand: string;
}

const UserOrders = () => {
  const router = useRouter();

  const goToProductDetail = (orderId: string) => {
    router.push(`${USER_ORDER_DETAILS}`);
    console.log('ID',orderId);
    
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Delivered':
        return 'green';
      case 'Returned':
        return '#FFCC00';
      case 'Cancelled':
        return 'red';
      default:
        return 'inherit';
    }
  };

  const orders: Order[] = [
    {
      id: 1,
      orderId: '4844458',
      productImg: 'https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/111_16983895544988_shopygram_image.webp',
      product: 'Black Mat With Boosted Sound',
      price: '702',
      size: 32,
      quantity: 2,
      subtotal: '702',
      status: 'Delivered',
      date: '26/02/24',
      brand: 'Krockers'
    },
    {
      id: 2,
      orderId: '4844459',
      productImg: 'https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/111_16983895541791_shopygram_image.webp',
      product: 'White Mat With Boosted Sound',
      price: '802',
      size: 32,
      quantity: 3,
      subtotal: '802',
      status: 'Returned',
      date: '26/02/24',
      brand: 'Krockers'

    },
    {
      id: 3,
      orderId: '4844460',
      productImg: 'https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/27_16958196854317_shopygram_image.jpg',
      product: 'Blue Mat With Boosted Sound',
      price: '902',
      size: 32,
      quantity: 4,
      subtotal: '902',
      status: 'Cancelled',
      date: '26/02/24',
      brand: 'Krockers'
    },
    {
      id: 3,
      orderId: '4844460',
      productImg: 'https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/27_16958196854317_shopygram_image.jpg',
      product: 'Blue Mat With Boosted Sound',
      price: '902',
      size: 32,
      quantity: 4,
      subtotal: '902',
      status: 'Cancelled',
      date: '26/02/24',
      brand: 'Krockers'
    },
    {
      id: 3,
      orderId: '4844460',
      productImg: 'https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/27_16958196854317_shopygram_image.jpg',
      product: 'Blue Mat With Boosted Sound',
      price: '902',
      size: 32,
      quantity: 4,
      subtotal: '902',
      status: 'Cancelled',
      date: '26/02/24',
      brand: 'Krockers'
    },
  ];

  const isMobile = useIsMobile();

  return (
    <>
      {isMobile ? (
        <div className={`mx-auto msBgGrayColor`}>
          <div className={style.fixedHeader}>
            <SubHeader title={accountOrder} />
          </div>
          <div className='m-4 py-4'>
            <ul className="space-y-4">
              {orders.map((order, index) => (
                <li key={index} className="bg-white rounded-lg shadow-md p-4" onClick={() => goToProductDetail(order.orderId)}>
                  <div className="flex justify-normal space-x-4">
                    <img
                      alt="Product"
                      className="rounded-lg"
                      height="100"
                      src={order.productImg}
                      style={{
                        aspectRatio: "100/100",
                        objectFit: "cover",
                      }}
                      width="100"
                    />
                    <div className="flex flex-col justify-between">
                      <div>
                        <p className="text-sm font-bold">Feb 13, 2024</p>
                        <h2 className="font-bold">{order.product}</h2>
                        <p className="text-sm">{order.product}</p>
                        <div className='flex justify-between'>
                          <p className="text-sm">{`Size: ${order.size}`}</p>
                          <p className="text-sm">{`Qty: ${order.quantity}`}</p>
                        </div>
                      </div>
                      <div className="flex justify-between items-center">
                        <div>
                          <p className="text-sm font-semibold" style={{ color: getStatusColor(order.status) }}>{order.status}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      ) : (
        <>
          <SubHeader title={accountOrder} />
          <div className="flex flex-col items-center my-8">
            <div className="overflow-x-auto w-full p-2">
              <Table>
                <TableHead className={`border-none bgBlushPink shadow-cyan-500/50 ${style.tableHeadShadow}`}>
                  <TableRow>
                    <TableCell className={`${style.tableHeader} textPurple text-center fs-15`}>Data/Order ID</TableCell>
                    <TableCell className={`${style.tableHeader} textPurple fs-15`}>Product</TableCell>
                    <TableCell className={`${style.tableHeader} textPurple fs-15`}>Price</TableCell>
                    <TableCell className={`${style.tableHeader} textPurple fs-15`}>Size</TableCell>
                    <TableCell className={`${style.tableHeader} textPurple fs-15`}>QTY</TableCell>
                    <TableCell className={`${style.tableHeader} textPurple fs-15`}>Sub-Total</TableCell>
                    <TableCell className={`${style.tableHeader} textPurple fs-15`}>Status</TableCell>
                    <TableCell className={`${style.tableHeader} textPurple fs-15`}></TableCell>
                  </TableRow>
                </TableHead>
                <TableBody >
                  <TableRow className='border-none'>
                    <TableCell className='border-none'> </TableCell>
                  </TableRow>
                </TableBody>
                <TableBody className={style.tableBody}>
                  {orders.map((order, index) => (
                    <TableRow key={index} className={style.rowHeight}>
                      <TableCell className={`text-center fs-13 ${style.tableHeader}`}>
                        {order.date} <br /> order #{order.orderId}
                      </TableCell>
                      <TableCell style={{ width: '25%' }} className={style.tableHeader}>
                        <div className={`${style.orderData} grid-cols-2`}>
                          <img
                            alt="Product"
                            className={style.orderImgAlign}
                            src={order.productImg}
                          />
                          <div>
                            <p className='fs-13 font-semibold'>{order.brand}</p>
                            <p className='fs-13 mediumGray'>{order.product}</p>
                          </div>
                        </div>
                      </TableCell>
                      <TableCell className={`${style.tableHeader} fs-13`}>&#8377; {order.price}</TableCell>
                      <TableCell className={`${style.tableHeader} fs-13`}>{order.size}</TableCell>
                      <TableCell className={`${style.tableHeader} fs-13`}>{order.quantity}</TableCell>
                      <TableCell className={`${style.tableHeader} fs-13`}>&#8377; {order.subtotal}</TableCell>
                      <TableCell className={`${style.tableHeader} fs-13`}>
                        <Badge style={{ color: getStatusColor(order.status) }}>{order.status}</Badge>
                      </TableCell>
                      <TableCell className={`${style.tableHeader}`}>
                        <p
                          className='fs-13 cursor-pointer hover:text-blue-500'
                          onClick={() => goToProductDetail(order.orderId)}>
                          View Details
                        </p>
                      </TableCell>
                    </TableRow>
                  ))}

                </TableBody>
              </Table>
            </div>
          </div>
        </>
      )}
    </>
  );
}

export default UserOrders;
