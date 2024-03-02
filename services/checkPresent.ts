export const checkPresentOrNot = async (phonenumber:any,registerUserMutation:any) => {
    console.log("Sending OTP for phone number:", phonenumber);
    // setModalOpen(true);
    try {
      const result = await registerUserMutation({
        variables: { 
            phoneNo: phonenumber
         },
      });
    //   if (result.data) sendOtpsss();
      localStorage.setItem('presentOrNot', JSON.stringify(result.data.userexistOrNot));
      console.log("GraphQL Mutation Result:", result.data);
    //   setModalOpen(true);
    return result;
    } catch (error) {
      console.log(error);
    }
  };