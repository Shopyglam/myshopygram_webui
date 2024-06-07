"use client";
import React from "react";
import Box from "@mui/material/Box";
import Drawer from "@mui/material/Drawer";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemText from "@mui/material/ListItemText";
import { useTheme } from "@mui/material/styles";
import { useRouter } from "next/navigation";
import style from "../../../app/seller/style.module.css";
import styles from "./style.module.css";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import { Create_Post_Report_MUTATION } from "@/graphql/mutations/post";
import { useMutation } from "@apollo/client";
import client from "@/appolloClient";
import { CreateReport } from "@/services/createPostReport";
import { getAuthToken } from "@/services/auth";
import { Button } from "@mui/material";

type Anchor = "bottom";
const defaultTabsData: DashboardTab[] = [
  { id: "1", name: "First Tab", path: "" },
  { id: "2", name: "Second Tab", path: "" },
  { id: "3", name: "Third Tab", path: "" },
];

interface DynamicData {
  buttonName?: React.ReactNode | string;
  tabsAndPathData?: DashboardTab[];
  showIcon?: boolean;
  postId?: any;
  groupButton?:any;
}

interface DashboardTab {
  id: string;
  name: string;
  path?: string;
}

export const BottomDrawer: React.FC<DynamicData> = ({
  tabsAndPathData = defaultTabsData,
  buttonName = "Button",
  showIcon = true,
  postId,
  groupButton
}) => {
    const token = getAuthToken();
  //// create post report api call
  const [CreatePostReportMutation] = useMutation(Create_Post_Report_MUTATION, {
    client,
  });
  //

  const theme = useTheme();
  const [state, setState] = React.useState({
    bottom: false,
  });

  const router = useRouter();
  const goToPages = (path: string = "", name = "") => {
    console.log(name);
    if (name == "Report Post") {
      const reportData = CreateReport(
        "report resone",
        token,
        CreatePostReportMutation
      );
    }

    // router.push(path);
  };

  const toggleDrawer =
    (anchor: Anchor, open: boolean) =>
    (event: React.KeyboardEvent | React.MouseEvent) => {
      if (
        event.type === "keydown" &&
        ((event as React.KeyboardEvent).key === "Tab" ||
          (event as React.KeyboardEvent).key === "Shift")
      ) {
        return;
      }
      setState({ ...state, [anchor]: open });
    };

  const list = (anchor: Anchor) => (
    <Box
      role="presentation"
      onClick={toggleDrawer(anchor, false)}
      onKeyDown={toggleDrawer(anchor, false)}
    >
      <List
        className={style.dividers}
        component="nav"
        aria-label="account folders"
      >
        {tabsAndPathData.map((page) => (
          <div key={page.id}>
            <ListItem
              button
              className={style.buttons}
              onClick={() => goToPages(page.path, page.name)}
            >
              <ListItemText primary={page.name} />
            </ListItem>
          </div>
        ))}
      </List>
    </Box>
  );

  return (
    <div>
      {/* */}
      { groupButton? <Button onClick={toggleDrawer("bottom", true)}  className="bgSoftPeach rounded-full w-full mt-2 textPurple font-semibold shadow" size="large">{buttonName}</Button> : <p className={styles.buttons} onClick={toggleDrawer("bottom", true)}>
        {buttonName}
        {showIcon && <ChevronRightIcon className={styles.iconSize} />}
      </p> }
      
      <Drawer
        PaperProps={{
          sx: {
            width: "65%",
            [theme.breakpoints.down("md")]: {
              width: "65%",
            },
            [theme.breakpoints.down("sm")]: {
              width: "100%",
            },
            margin: "auto",
          },
        }}
        anchor="bottom"
        open={state.bottom}
        onClose={toggleDrawer("bottom", false)}
      >
        {list("bottom")}
      </Drawer>
    </div>
  );
};
