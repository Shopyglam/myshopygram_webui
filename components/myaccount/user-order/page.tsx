'use client'
import React, { useCallback } from 'react';
import SubHeader from '../../../components/subheader/page';
import { accountOrder } from '../../../core/constant';
import { USER_ORDER_DETAILS } from '../../../core/routes';
import { useRouter } from "next/navigation";
import style from './style.module.css';
import { Avatar, Badge, Button, Table, TableBody, TableHead, TableCell, TableRow } from '@mui/material';
import { MSButton } from '@/components/button/page';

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

  const goToProductDetail = () => {
    router.push(USER_ORDER_DETAILS);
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
      orderId: 'Order #4844458',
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
      orderId: 'Order #4844459',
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
      orderId: 'Order #4844460',
      productImg: 'https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/27_16958196854317_shopygram_image.jpg',
      product: 'Blue Mat With Boosted Sound',
      price: '902',
      size: 32,
      quantity: 4,
      subtotal: '902',
      status: 'Cancelled'
    },
  ];

  return (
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
                <TableRow key={index} className={style.rowHeight}>
                  <TableCell>{index + 1}</TableCell>
                  <TableCell className={style.tableHeader}>{order.orderId}</TableCell>
                  <TableCell style={{ width: '25%' }}>
                    <div className={`${style.orderData}`}>
                      <img
                        alt="Product"
                        className={style.orderImgAlign}
                        src={order.productImg}
                      />
                      <span>{order.product}</span>
                    </div>
                  </TableCell>
                  <TableCell >&#8377; {order.price}</TableCell>
                  <TableCell >{order.size}</TableCell>
                  <TableCell >{order.quantity}</TableCell>
                  <TableCell >&#8377; {order.subtotal}</TableCell>
                  <TableCell>
                    <Badge style={{ color: getStatusColor(order.status) }}>{order.status}</Badge>
                  </TableCell>
                  <TableCell >
                    <MSButton
                     text="View Details"
                     onClick={() => goToProductDetail()}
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
  );
}

export default UserOrders;
