export const userReg = async (
  phoneNumber: any,
  registerFirstUserMutation: any
) => {
  const result = await registerFirstUserMutation({
    variables: {
        registrationInput: {
          phoneNo: phoneNumber,
          userName:  "John Doe"
        }
    },
  });
  let checkUser: any = localStorage.getItem("presentOrNot");
  console.log(checkUser);
  if (checkUser == false) {
    console.log("kkkk");
  }
return result;
  // console.log(result.errors);
};
