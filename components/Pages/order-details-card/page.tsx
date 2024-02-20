"use client";
import { Card, CardContent, Grid, Typography } from "@mui/material";
import React from "react";
import { MSButton } from "../../Shared/button/page";
import styles from "../order-details-card/style.module.css";
import IconButtons from "../../Shared/icon-button/page";
import AddIcon from "@mui/icons-material/Add";
import PaymentCard from "../payment-card/page";
import gpayIcon from "../../../public/icons/gpay 1.svg";
import debitCardIcon from "../../../public/icons/credit-card.svg";
import cashIcon from "../../../public/icons/banknotes 1.svg";

let listOfAddress = [
  {
    address: {
      street: "123 Main Street",
      city: "Cityville",
      state: "Stateville",
      postalCode: "12345",
      country: "Countryland",
      Contact: "999999999",
    },
  },
];
interface contentData {
  address: {
    street: string;
    city: string;
    state: string;
    country: string;
    postalCode: string;
    Contact: string;
  };
}

export default function OrderDetailsCard({
  onClick = () => {},
  color = "primary",
  className = "",
  content = listOfAddress,
  action = "",
}) {
  return (
    <>
      <Card className={`${styles.msCardGrayColor}`}>
        <div>
          {content.map((data: contentData) => (
            <CardContent className="mx-5" key={data?.address?.Contact}>
              <div className="mt-2 float-right">Change</div>
              <div className="my-6">
                <strong>Delivery Address</strong>
              </div>
              <p className="font-medium">
                {data?.address?.street}, {data?.address?.city},{" "}
                {data?.address?.state}, {data?.address?.country},{" "}
                {data?.address?.postalCode}
              </p>
              <Typography className="my-2">
                <span> Contact </span> :{data?.address?.Contact}
              </Typography>
              <IconButtons
                iconLabel="Add New Address"
                className={`${styles.add_address_button} msSecondaryBgColor msWhiteColor fs-16 mt-2`}
                iconName={<AddIcon style={{ fontSize: 20 }} />}
              />
            </CardContent>
          ))}
        </div>
        <CardContent>
          <h1 className="font-bold mb-2 px-5">Order Details</h1>
          <Grid container className="px-5">
            <Grid xs={6} item className={`${styles.myGridItem}`}>
              Total MRP
            </Grid>
            <Grid xs={6} item className={`text-right ${styles.myGridItem}`}>
              ₹5,996
            </Grid>
            <Grid xs={6} item className={`${styles.myGridItem}`}>
              Discount MRP
            </Grid>
            <Grid xs={6} item className={`text-right ${styles.myGridItem}`}>
              -₹3,188
            </Grid>
            <Grid item xs={6}  className={`${styles.myGridItem}`}>
              Delivery
            </Grid>
            <Grid
              item
              xs={6}
              className={`text-right ${styles.myGridItem} msPrimarytextColor`}
            >
              Free
            </Grid>
            <div className={`${styles.subEvents}`}></div>
            <div className="font-bold w-full inline-flex mb-3">
              <Grid item xs={6} className={`${styles.myGridItem}`}>
                Total Amount
              </Grid>
              <Grid item xs={6} className={`text-right ${styles.myGridItem}`}>
                ₹2,808
              </Grid>
            </div>
          </Grid>
          <div className={`${styles.paymentCard}`}>
            <h1 className="px-6 font-bold">Payment</h1>
          <PaymentCard text="Google Pay" icon={gpayIcon.src} className={styles.msPaymentCardGrayColor}/>
          <PaymentCard text="Credit / Debit Card" icon={debitCardIcon.src} className={styles.msPaymentCardGrayColor}/>
          <PaymentCard text="Cash on Delivery"  icon={cashIcon.src} className={styles.msPaymentCardGrayColor}/>
          </div>
          <div>
            <MSButton
              text="Proceed To Pay"
              color="msSecondaryBgColor"
              className={`${styles.centeredButton} mt-6`}
            />
          </div>
        </CardContent>
      </Card>
    </>
  );
}
