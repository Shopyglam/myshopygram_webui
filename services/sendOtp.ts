export const sendOtp = async (phonenumber:any,sendOtpMutation:any) => {
    try {
      const result = await sendOtpMutation({
        variables: {
          sendOtpInput: {
            phoneNo: phonenumber, // Make sure 'phonenumber' is defined and holds the user's phone number
          },
        },
      });
      // Assuming you want to do something with the result, like displaying a message
      console.log(result.data.sendOtps.message);
      return result;
    } catch (error) {
      console.error(error);
    }
  }