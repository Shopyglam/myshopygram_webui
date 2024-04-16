export const contactUs = async (
    data: any,
    // token: any,
    userEditMutation: any
  ) => {
     const result = await userEditMutation({
      variables: {
        usersendemail: {
          subject: "abc",
          name: data.name,
          mobile: data.phonenumber,
          email: data.email,
          reason: data.message
        }
      },
    });
    return result;
  };