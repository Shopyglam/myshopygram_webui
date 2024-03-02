export const verifyOtps = async (
  phoneNumber: any,
  otp: any,
  verifyOtpMutation: any
) => {
  try {
    const result = await verifyOtpMutation({
      variables: {
        verifyOtp: {
          phoneNo: phoneNumber,
          otp: Number(otp),
        },
      },
    });

    // Handle result
    console.log(result);
    return result;
  } catch (error) {
    // Handle error
    console.error(error);
  }
};
