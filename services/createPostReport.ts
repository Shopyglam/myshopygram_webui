export const CreateReport = async (
  report: any,
  token: any,
  CreatePostReportMutation: any
) => {
  try {
    const result = await CreatePostReportMutation({
      variables: {
        savePostreport: {
          postId: 3,
          reportType: "spam",
          reason: "This post contains inappropriate content.",
        },
        token: token,
      },
    });
    return result;
  } catch (error) {
    console.error(error);
  }
};
