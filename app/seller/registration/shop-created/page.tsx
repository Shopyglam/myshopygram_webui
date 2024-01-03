import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import React from "react";
import ShopCreatedIcon from "../../../../public/icons/output-onlinegiftools.gif";
import { MSButton } from "../../../../component/button";
import styles from "../../../../pages/seller/registration/style.module.css";
import Header from "../../../../component/subheader/index";
import { useRouter } from "next/navigation";
import {SELLER} from '../../../../core/routes'

export default function ShopCreated() {
  let router=useRouter();
  function goToDashbord(){
    router.push(SELLER)
  }
  return (
    <>
      <Header title="Shop Created" />
      <Card className="shadow-none mt-1">
        <CardContent>
          <div className="hp-wrapper text-center">
            <h1 className="mb-2 text-black">
              <strong>Congratulations!</strong>{" "}
            </h1>
            <p className="m-0 mt-10">
              Your Shop Has Been <span>Updated</span>
              <span>Created</span> <br />
              Successfully.
            </p>
          </div>
          <div className="ion-margin-vertical">
            <img src={ShopCreatedIcon.src} width="55%" className="mx-auto" />
          </div>
        </CardContent>
        <MSButton
          className={`${styles.subButton} w-full mt-5 rounded-full`}
          text="Add Your Product"
          color="msSecondaryBgColor"
          type="submit"
        />
        <MSButton
          className={`${styles.subButton} w-full mt-2 rounded-full bg-black`}
          text="Go To My Dashboard"
          color="msSecondaryBgColor"
          type="button"
          onClick={goToDashbord}
        />
      </Card>
    </>
  );
}
