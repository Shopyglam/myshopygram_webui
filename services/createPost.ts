export const  CreatePost = async (
    data: any,
    token: any,
    userEditMutation: any
  ) => {
     const result = await userEditMutation({
      variables: {
        // {
            createPostInput: {
              caption: "Your Caption Here",
              sellerId: 1,
              productId: "1",
              medias: [
                {
                  media: "media_url_1",
                  mediaType: 1
                },
                {
                  media: "media_url_2",
                  mediaType: 2
                }
              ],
              tags: [
                {
                  "name": "tag1"
                },
                {
                  "name": "tag2"
                }
              ]
            },
            token: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzZWN1cml0eUlkIjoiNyIsIm5hbWUiOiJudWxsIG51bGwiLCJpZCI6NywicGhvbmVObyI6Ijk5OTk5OTk5OTkiLCJpYXQiOjE3MTE5NTQ2MzYsImV4cCI6MTcxMjA0MTAzNn0.WaIUzsCPDRL6gPtTpLWJh8JM5loIxjED2XrqbYh1VsM"
          }
    //   },
    });
    return result;
  };