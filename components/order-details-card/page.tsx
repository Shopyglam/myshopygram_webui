"use client";
import { Card, CardContent, Grid } from "@mui/material";
import React from "react";
import { MSButton } from "../button/page";
import styles from "../order-details-card/style.module.css";

export default function OrderDetailsCard() {
  return (
    <>
      <Card className={`${styles.msCardGrayColor}`}>
        <CardContent>
          <h1 className="font-bold mb-2 px-5">Order Details</h1>
          <Grid container className="px-5">
            <Grid xs={6} className={`${styles.myGridItem}`}>
              Total MRP
            </Grid>
            <Grid xs={6} className={`text-right ${styles.myGridItem}`}>
              ₹5,996
            </Grid>
            <Grid xs={6} className={`${styles.myGridItem}`}>
              Discount MRP
            </Grid>
            <Grid xs={6} className={`text-right ${styles.myGridItem}`}>
              -₹3,188
            </Grid>
            <Grid item xs={6} className={`${styles.myGridItem}`}>
              Delivery
            </Grid>
            <Grid item xs={6} className={`text-right ${styles.myGridItem} msPrimarytextColor`}>
              free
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
          <div>
            <MSButton
              text="Process To Pay"
              color="msSecondaryBgColor"
              className={`${styles.centeredButton}`}
            />
          </div>
        </CardContent>
      </Card>
    </>
  );
}
