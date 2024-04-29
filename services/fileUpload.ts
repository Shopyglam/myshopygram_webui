
export const fileUpload = async (userImage: File,purpose:any, fileUploadMutation: any) => {
  try {
    console.log(userImage);
    
    const result = await fileUploadMutation({
      variables: { file: userImage.name, purpose: purpose },
    });
    return result;
  } catch (error) {
    console.error(error);
  }
};

