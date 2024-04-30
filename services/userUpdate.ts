export const userUpdates = async (
  userData: any,
  // token: any,
  userEditMutation: any
) => {
   const result = await userEditMutation({
    variables: {
      updateUserInput: {
        userName: userData.username,
        email: userData.email,
        firstName: userData.firstname,
        lastName: userData.lastname,
        dateOfBirth: userData.DateOfBirth,
        userImage: "",
        gender: userData.gender,
      },
    },
    // context: {
    //   headers: {
    //     Authorization: `Bearer ${token}`,
    //   },
    // },
  });
  return result;
};
