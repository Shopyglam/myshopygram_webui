
export const fileUpload = async (userImage: any,purpose:any, fileUploadMutation: any) => {
  try {
    console.log(userImage);
    
    const result = await fileUploadMutation({
      variables: { file: userImage, purpose: purpose },
    });
    return result;
  } catch (error) {
    console.error(error);
  }
};

