import React, { useState } from "react";
import {
  Avatar,
  Divider,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
} from "@mui/material";
import { MSButton } from "../../components/Shared/button/page";
import { MentionsInput, Mention } from "react-mentions";
import { DialogBox } from "../../components/Shared/dialog/page";
import { genPageMetadata } from "../seo";
import { Metadata } from "next";
import { useMutation, useQuery } from "@apollo/client";
import { Get_Find_Comment } from "@/graphql/queries/post";
import { commentLikes } from "@/services/commentLike";
import client from "@/appolloClient";
import { COMMENT_LIKE } from "@/graphql/mutations/post";

const pageTitle = "Comment";
export const metadata: Metadata = genPageMetadata({
  title: pageTitle,
  description: "page description",
});

export default function CommentModal() { 
  const [open, setOpen] = useState(false);
  const [value, setValue] = useState("");

  interface SuggestionDataItem {
    id: string;
    display: string;
  }

  const users: SuggestionDataItem[] = [
    { id: "1", display: "Abdul" },
    { id: "2", display: "Muzzammil" },
    { id: "3", display: "Ashok" },
  ];

  // Get_Similar_Post_Query
  let postId = 1;
  let start = 0;
  let length = 30;

  const {
    loading: SimilarDataLoading,
    error: SimilarDataError,
    data: SimilarData,
  } = useQuery(Get_Find_Comment, {
    variables: { postId, start, length },
  });

  //   //call commentLikes api
  //   const [commentLikesMutation] = useMutation(COMMENT_LIKE, {
  //     client,
  //   });

  // const sendFile= await commentLikes(1,'',commentLikesMutation);

  return (
    <div>
      <DialogBox
        hideAgreeButton={true}
        hideCancelButton={true}
        fullScreen={true}
        dialogTitle="Comments"
        contentData={
          <div>
            <div className=" absolute bottom-4 p-3 w-full align-middle">
              <MentionsInput
                value={value}
                allowSuggestionsAboveCursor={true}
                forceSuggestionsAboveCursor={true}
                allowSpaceInQuery={true}
                onChange={(e: any) => setValue(e.target.value)}
                placeholder="     Type comment here..."
                className="border-gray-800 border-1 rounded-xl h-11 my-4"
              >
                <Mention
                  trigger="@"
                  data={users}
                  renderSuggestion={(
                    suggestion: any,
                    search: any,
                    highlightedDisplay: any
                  ) => (
                    <div className="border-gray-300 border-1 rounded">
                      <List className="p-0 m-0 border-none">
                        <ListItem className="hover:bg-slate-300">
                          <ListItemAvatar>
                            <Avatar src="/broken-image.jpg" />
                          </ListItemAvatar>
                          <ListItemText
                            primary={highlightedDisplay}
                            secondary="@Shopyglam.com @Shopyglam.com @Shopyglam.com @Shopyglam.com"
                          />
                        </ListItem>
                      </List>
                      <Divider />
                    </div>
                  )}
                />
              </MentionsInput>
              <MSButton text="Post Comment" className="w-full rounded-xl" />
            </div>
          </div>
        }
      />
    </div>
  );
}
