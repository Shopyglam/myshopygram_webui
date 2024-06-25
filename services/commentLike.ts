export const commentLikes = async (
  id: any,
  token: any,
  commentLikesMutation: any
) => {
  try {
    const result = await commentLikesMutation({
      variables: {
        id: id,
        token: token,
      },
    });
    return result;
  } catch (error) {
    console.log(error);
  }
};
