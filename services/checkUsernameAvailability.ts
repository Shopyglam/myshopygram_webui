export const CheckUsernameAvailability = async (name:any,registerUserMutation:any) => {
    // setModalOpen(true);
    try {
      const result = await registerUserMutation({
        variables: { 
            userNameData: {
                userName: name
              }
         },
      });
   console.log(result);
   
    //   setModalOpen(true);
    return result;
    } catch (error) {
      console.log(error);
    }
  };