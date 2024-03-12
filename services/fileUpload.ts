
export const fileUpload = async (userImage: any,purpose:any, fileUploadMutation: any) => {
  try {
    const result = await fileUploadMutation({
      variables: { file: userImage, purpose: purpose },
    });
    console.log(result.data.sendOtps.message);
    return result;
  } catch (error) {
    console.error(error);
  }
};
