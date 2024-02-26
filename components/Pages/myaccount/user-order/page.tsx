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
}

const UserOrders = () => {
  const router = useRouter();

  const goToProductDetail = (orderId: string) => {
    router.push(`${USER_ORDER_DETAILS}`);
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
      status: 'Delivered'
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
      status: 'Returned'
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
      status: 'Cancelled'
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
      status: 'Cancelled'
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
      status: 'Cancelled'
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
            <div className="overflow-x-auto w-full">
              <Table>
                <TableHead className='border msOrderHeaderBgColor'>
                  <TableRow>
                    <TableCell className={style.tableHeader}>Sr.No</TableCell>
                    <TableCell className={style.tableHeader}>Order ID</TableCell>
                    <TableCell className={style.tableHeader}>Product</TableCell>
                    <TableCell className={style.tableHeader}>Price</TableCell>
                    <TableCell className={style.tableHeader}>Size</TableCell>
                    <TableCell className={style.tableHeader}>QTY</TableCell>
                    <TableCell className={style.tableHeader}>Sub-Total</TableCell>
                    <TableCell className={style.tableHeader}>Status</TableCell>
                    <TableCell className={style.tableHeader}></TableCell>
                  </TableRow>
                </TableHead>
                <TableBody className='border'>
                  {orders.map((order, index) => (
                    <TableRow key={index} className={style.rowHeight} style={{padding:'20px 0px'}}>
                      <TableCell className={`text-center ${style.tableHeader}`}>{index + 1}</TableCell>
                      <TableCell className={style.tableHeader}>{order.orderId}</TableCell>
                      <TableCell style={{ width: '25%' }} className={style.tableHeader}>
                        <div className={`${style.orderData}`}>
                          <span  style={{ width: '25%' }}>
                          <img
                            alt="Product"
                            className={style.orderImgAlign}
                            src={order.productImg}
                          />
                          </span>
                          <span  style={{ width: '75%' }}>{order.product}</span>
                        </div>
                      </TableCell>
                      <TableCell className={style.tableHeader}>&#8377; {order.price}</TableCell>
                      <TableCell className={style.tableHeader}>{order.size}</TableCell>
                      <TableCell className={style.tableHeader}>{order.quantity}</TableCell>
                      <TableCell className={style.tableHeader}>&#8377; {order.subtotal}</TableCell>
                      <TableCell className={style.tableHeader}>
                        <Badge style={{ color: getStatusColor(order.status) }}>{order.status}</Badge>
                      </TableCell>
                      <TableCell className={style.tableHeader}>
                        <MSButton
                          text="View Details"
                          onClick={() => goToProductDetail(order.orderId)}
                          color='msSecondaryBgColor'
                        />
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
