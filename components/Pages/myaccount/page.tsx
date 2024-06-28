"use client";
import * as React from "react";
import Avatar from "@mui/material/Avatar";
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";
import Skeleton from "@mui/material/Skeleton";
import {
  following,
  likes,
  wishlist,
  accountPage,
} from "../../../core/navigationConstants";
import { settingPage } from "../../../core/navigationConstants";
import { myAccountPage } from "../../../core/navigationConstants";
import style from "./style.module.css";
import { styled } from "@mui/material/styles";
import MuiAccordion, { AccordionProps } from "@mui/material/Accordion";
import { useRouter } from "next/navigation";
import { BottomDrawer } from "../../Shared/drawer/page";
import { FOLLOWING, LIKES, WISHLIST, USER_PROFILE } from "../../../core/routes";
import ListItems from "../../Shared/list-Item/page";
import { EditIcon } from "../../Shared/MUI-icons/page";
import { useQuery } from "@apollo/client";
import { User_Me_Query } from "@/graphql/queries/users";
import { User_Following_Query } from "@/graphql/queries/userFollowing";

const Accordion = styled((props: AccordionProps) => (
  <MuiAccordion disableGutters elevation={0} square {...props} />
))(({ theme }) => ({
  border: `none ${theme.palette.divider}`,
  "&:not(:last-child)": {
    borderBottom: 0,
  },
  "&:before": {
    display: "none",
  },
}));

export default function MyAccount() {
  const { loading, error, data } = useQuery(User_Me_Query);
  console.log(data?.GetCurrentUser);
  const {
    loading: loadings,
    error: errors,
    data: datas,
  } = useQuery(User_Following_Query);
  console.log(datas);
  const router = useRouter();
  const navigate = (path: string) => {
    router.push(path);
  };

  const onEditProfile = () => {
    router.push(USER_PROFILE);
  };

  if (loading) {
    return (
      <>
        <div style={{ padding: "0px 8px" }}>
          <Skeleton variant="text" width={210} height={40} />
          <Box sx={{ flexGrow: 2 }}>
            <Grid container className={style.topMenu}>
              <Grid item xs>
                <Skeleton variant="circular" width={60} height={60} />
              </Grid>
              <Grid item xs>
                <Skeleton variant="text" width={60} />
              </Grid>
              <Grid item xs>
                <Skeleton variant="text" width={60} />
              </Grid>
              <Grid item xs>
                <Skeleton variant="text" width={60} />
              </Grid>
            </Grid>
          </Box>
          <Box>
            <Grid container className={style.userName}>
              <Grid item lg={10.2} md={10.5} sm={8.3} xs={8.9}>
                <Skeleton variant="text" width={100} />
              </Grid>
              <Grid item xs={1.1} className={style.editIcon}>
                <Skeleton variant="rectangular" width={40} height={30} />
              </Grid>
            </Grid>
          </Box>
          {/* <Box>
            <Grid container spacing={2}>
              <Grid item xs={6}>
                <Skeleton variant="rectangular" width="100%" height={50} />
              </Grid>
              <Grid item xs={6}>
                <Skeleton variant="rectangular" width="100%" height={50} />
              </Grid>
            </Grid>
          </Box>
          <Box className="pt-1">
            <Grid container spacing={2}>
              <Grid item xs={6}>
                <Skeleton variant="rectangular" width="100%" height={50} />
              </Grid>
              <Grid item xs={6}>
                <Skeleton variant="rectangular" width="100%" height={50} />
              </Grid>
            </Grid>
          </Box> */}
        </div>
        <div style={{ marginTop: "10px", padding: "0px 8px" }}>
          <Grid item xs={12}>
            <Skeleton variant="rectangular" width="100%" height={50} />
          </Grid>
          <Grid item xs={12} style={{ marginTop: "10px" }}>
            <Skeleton variant="rectangular" width="100%" height={50} />
          </Grid>
          <Grid item xs={12} style={{ marginTop: "10px" }}>
            <Skeleton variant="rectangular" width="100%" height={50} />
          </Grid>
          <Grid item xs={12} style={{ marginTop: "10px" }}>
            <Skeleton variant="rectangular" width="100%" height={50} />
          </Grid>
          <Grid item xs={12} style={{ marginTop: "10px" }}>
            <Skeleton variant="rectangular" width="100%" height={50} />
          </Grid>
          <Grid item xs={12} style={{ marginTop: "10px" }}>
            <Skeleton variant="rectangular" width="100%" height={50} />
          </Grid>
          <Grid item xs={12} style={{ marginTop: "10px" }}>
            <Skeleton variant="rectangular" width="100%" height={50} />
          </Grid>
          <Grid item xs={12} style={{ marginTop: "10px" }}>
            <Skeleton variant="rectangular" width="100%" height={50} />
          </Grid>
        </div>
      </>
    );
  }

  return (
    <div>
      <h2 className={style.header}>{accountPage}</h2>
      <div>
        <Box sx={{ flexGrow: 2 }}>
          <Grid container className={style.topMenu}>
            <Grid xs>
              <Avatar className={style.avatar} src="/broken-image.jpg" />
            </Grid>
            <Grid
              xs
              onClick={() => navigate(FOLLOWING)}
              className="cursor-pointer"
            >
              <strong>{"2"}</strong>
              <br />
              <strong>{following}</strong>
            </Grid>
            <Grid xs onClick={() => navigate(LIKES)} className="cursor-pointer">
              <strong>{"2"}</strong>
              <br />
              <strong>{likes}</strong>
            </Grid>
            <Grid
              xs
              onClick={() => navigate(WISHLIST)}
              className="cursor-pointer"
            >
              <strong>{"2"}</strong>
              <br />
              <strong>{wishlist}</strong>
            </Grid>
          </Grid>
        </Box>
      </div>
      <div>
        <Box>
          <Grid container className={style.userName}>
            <Grid xs={10.9}>
              <strong>{data?.GetCurrentUser?.userName}</strong>
              <br />
              <Typography
                variant="body2"
                gutterBottom
                className={style.topography}
              >
                {data?.GetCurrentUser?.email}
                <br />
                {data?.GetCurrentUser?.phoneNo}
              </Typography>
            </Grid>
            <Grid onClick={onEditProfile} xs={1.1} className={style.topMenu}>
              <EditIcon />
            </Grid>
          </Grid>
        </Box>
      </div>
      <ListItems tabsAndPathData={myAccountPage} />
      <div className={style.bottomDrawer}>
        <BottomDrawer tabsAndPathData={settingPage} buttonName="Settings" />
      </div>
      <hr className="text-gray-400" />
    </div>
  );
}
