'use client';
import React from "react";
const TabsButton = dynamic(() => import("../../../Shared/tabs/page"), { ssr: false });
import SubHeader from "../../../Shared/subheader/page";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import CardActions from "@mui/material/CardActions";
import Grid from "@mui/material/Grid";
import CreateRoundedIcon from '@mui/icons-material/CreateRounded';
import dynamic from "next/dynamic";
import Layouts from '@/components/Pages/seller/Layouts'
import WebSubHeader from "@/components/Shared/webSubHeader/page";
import { useIsMobile } from "@/core/constant";
import { Get_Own_Post_Query, Get_Seller_Id_Post_Query } from "@/graphql/queries/post";
import { useQuery } from "@apollo/client";
import { Skeleton } from "@mui/material";

interface postList {
  img: string;
  description: string;
  date: string;
}[]

interface dynamicCard {
  postTabs: string[]
}

export default function PostEditCard({postTabs }: dynamicCard) {
  const isMobile = useIsMobile();
// post api call 
 let start = 0;
 let length = 30;
 let sellerId = 1;
  const {
    loading: Loading,
    error: Error,
    data: data,
  } = useQuery(Get_Seller_Id_Post_Query, {
    variables: { sellerId,start,length },
  });

  if (Loading) {
   return (
    <>
    <Grid container spacing={2}>
      {Array.from(new Array(6)).map((_, index) => (
        <Grid item xs={6} key={index}>
          <Card>
            <Skeleton variant="rectangular" height={200} />
            <CardContent>
              <Skeleton variant="text" />
              <Skeleton variant="text" width="60%" />
            </CardContent>
            <CardActions className="border-t-2 pt-4">
              <Grid container spacing={2} className="text-center">
                <Grid item xs={6} className="p-0 border-r-2">
                  <Skeleton variant="text" />
                </Grid>
                <Grid item xs={6} className="p-0">
                  <Skeleton variant="text" />
                </Grid>
              </Grid>
            </CardActions>
          </Card>
        </Grid>
      ))}
    </Grid>
    </>
   ) 
  }


  return (
    <Layouts>
      {!isMobile ? <WebSubHeader title={'Post List'} /> : <SubHeader title={'Post List'} />}
      <TabsButton labels={postTabs} data={[<Grid container spacing={2}>
        {data?.map((x: postList) => (
          <Grid item xs={6} key={x.description}>
            <Card >
              <img style={{
                height: '100%',
                width: '100%',
                objectFit: 'cover',
                aspectRatio: ' 1/1.35'
              }}
                src={x.img}
              />
              <CardContent>
                <Typography gutterBottom component="div">
                  {x.description}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Created: <strong>{x.date}</strong>
                </Typography>
              </CardContent>
              <CardActions className="border-t-2 pt-4">
                <Grid container spacing={2} className="text-center">
                  <Grid item xs={6} className="p-0 border-r-2">
                    <div>
                      <CreateRoundedIcon />    Edit
                    </div>
                  </Grid>
                  <Grid item xs={6} className="p-0">
                    <div>
                      InActive
                    </div>
                  </Grid>
                </Grid>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>]} />
      {/* <Grid container spacing={2}>
        {postList.map((x:postList) => (
          <Grid item xs={6} key={x.description}>
            <Card>
              <img style={{height: '100%',
                  width: '100%',
                  objectFit: 'cover',
                  aspectRatio:' 1/1.5'
                }}
                src={x.img}
              />
              <CardContent>
                <Typography gutterBottom component="div">
                  {x.description}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                Created: <strong>{x.date}</strong> 
                </Typography>
              </CardContent> 
              <CardActions className="border-t-2 pt-4">
              <Grid container spacing={2} className="text-center">
              <Grid item xs={6} className="p-0 border-r-2">
                <div>
                <CreateRoundedIcon/>    Edit
                </div>
              </Grid>
              <Grid item xs={6} className="p-0">
                <div>
                    InActive
                </div>
              </Grid>
              </Grid>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid> */}
    </Layouts>
  );
}
