export const addKyc = async (kycForm:any,sellerRegMutation:any) => {
    try {
      const result = await sellerRegMutation({
        variables:{
            sellerKYC: {
              panCardNo: kycForm.pan,
              aadharCardNo:kycForm. aadhar,
              gstNo:kycForm.gstNumber ,
              gstAddress: kycForm.gstAddress,
              aadharCardFront: kycForm.aadharFront,
              aadharCardBack: kycForm.aadharBack,
              panCardFront:kycForm.panFront,
              panCardBack: kycForm.panBack
            }
          }
      });
      // console.log(result.data.sendOtps.message);
      return result;
    } catch (error) {
      console.error(error);
    }
  }