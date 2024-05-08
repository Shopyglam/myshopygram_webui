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
import { Get_Own_Post_Query } from "@/graphql/queries/post";
import { useQuery } from "@apollo/client";
import { Token } from "@/services/auth";

interface postList {
  img: string;
  description: string;
  date: string;
}[]

interface dynamicCard {
  postList: postList[]
  postTabs: string[]
}

export default function PostEditCard({ postList, postTabs }: dynamicCard) {
  const isMobile = useIsMobile();
// post api call 

  const {
    loading: Loading,
    error: Error,
    data: data,
  } = useQuery(Get_Own_Post_Query, {
    variables: { Token },
  });


  return (
    <Layouts>
      {!isMobile ? <WebSubHeader title={'Post List'} /> : <SubHeader title={'Post List'} />}
      <TabsButton labels={postTabs} data={[<Grid container spacing={2}>
        {postList.map((x: postList) => (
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
