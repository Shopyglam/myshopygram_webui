import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import React from "react";
import SubHeader from "../../components/Shared/subheader/page";
import Alert from "@mui/material/Alert";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemAvatar from "@mui/material/ListItemAvatar";
import ListItemText from "@mui/material/ListItemText";
import Avatar from "@mui/material/Avatar";
import { notification } from "../../core/constant";
import { Metadata } from "next";
import { genPageMetadata } from "../seo";
import StepperExample from "@/components/Shared/stepper/page";

const pageTitle = "Notifications";

export const metadata: Metadata = genPageMetadata({
  title: pageTitle,
  description: 'page description',
})

let notificationData = [
  {
    id: "655f1b2b6df1516a7a54802f",
    title:
      "MA SIYALA TEXILE is available to buy now, you can get it by going to your wishlist",
    description:
      "MA SIYALA TEXILE is available to buy now, you can get it by going to your wishlist",
    status: 1,
    created: 1700731691,
    updated: 1700740825,
    userId: 25,
    person:'https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp'
  },
  {
    id: "655f1b2b6df1516a7a54802f",
    title:
      "MA SIYALA TEXILE is available to buy now, you can get it by going to your wishlist",
    description:
      "MA SIYALA TEXILE is available to buy now, you can get it by going to your wishlist",
    status: 1,
    created: 1700731691,
    updated: 1700740825,
    userId: 26,
    person:'https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp'
  },
  {
    id: "655f1b2b6df1516a7a54802f",
    title:
      "MA SIYALA TEXILE is available to buy now, you can get it by going to your wishlist",
    description:
      "MA SIYALA TEXILE is available to buy now, you can get it by going to your wishlist",
    status: 1,
    created: 1700731691,
    updated: 1700740825,
    userId: 27,
    person:'https://dev-shopy-assets.s3.ap-south-1.amazonaws.com/products/26_16989231553585_shopygram_image.webp'
  },
];
export default function Notification() {
  return (
    <>
    <SubHeader title={notification}/>
     <List>
        {notificationData.map(({ title, description, created,person }, index) => (
            <Card className="mt-2">
          <ListItem button key={index + person}>
            <ListItemAvatar>
              <Avatar alt="Profile Picture" src={person} />
            </ListItemAvatar>
            <ListItemText primary={title} secondary={description}/>
            <p className="float-right">{created}</p>
          </ListItem>
          </Card>
        ))}
        <hr />
      </List>

      <StepperExample/>
    </>
  );
}
